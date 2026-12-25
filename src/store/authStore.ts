import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import axios from "axios";

import type {
    User,
    LoginRequest,
    RegisterRequest,
} from "../types/auth";

import {
    login as loginApi,
    register as registerApi,
    getMe,
} from "../api/authApi";

import { config } from "../config/env";

interface AuthState {
    user: User | null;
    token: string | null;
    expiresAt: string | null;
    isLoading: boolean;
    error: string | null;

    login: (data: LoginRequest) => Promise<boolean>;
    register: (data: RegisterRequest) => Promise<boolean>;
    logout: () => void;
    checkAuth: () => Promise<void>;
    clearError: () => void;
}

function getErrorMessage(error: unknown): string {
    if (axios.isAxiosError(error)) {
        if (error.response?.status === 401) {
            return "Неправильна пошта або пароль";
        }

        if (error.response?.status === 409) {
            return "Користувач із такою поштою вже існує";
        }

        return "Не вдалося виконати запит до сервера";
    }

    if (error instanceof Error) {
        return error.message;
    }

    return "Виникла невідома помилка";
}

export const useAuthStore = create<AuthState>()(
    persist(
        (set, get) => ({

            user: null,
            token: null,
            expiresAt: null,
            isLoading: false,
            error: null,

            // Вхід
            login: async (data) => {
                set({
                    isLoading: true,
                    error: null,
                });

                try {
                    const response = await loginApi(data);

                    set({
                        user: response.user,
                        token: response.token,
                        expiresAt: response.expiresAt,
                    });

                    return true;
                } catch (error) {
                    set({
                        error: getErrorMessage(error),
                    });

                    return false;
                } finally {
                    set({ isLoading: false });
                }
            },

            // Реєстрація
            register: async (data) => {
                set({
                    isLoading: true,
                    error: null,
                });

                try {
                    await registerApi(data);

                    return true;
                } catch (error) {
                    set({
                        error: getErrorMessage(error),
                    });

                    return false;
                } finally {
                    set({ isLoading: false });
                }
            },

            // Вихід
            logout: () => {
                set({
                    user: null,
                    token: null,
                    expiresAt: null,
                    error: null,
                    isLoading: false,
                });
            },

            // Перев автор
            checkAuth: async () => {
                const { token, expiresAt, user } = get();

                if (
                    !token ||
                    !expiresAt ||
                    !(Date.parse(expiresAt) > Date.now())
                ) {
                    get().logout();
                    return;
                }

                // Відн тест сесії
                if (config.useMock && user) {
                    return;
                }

                set({ isLoading: true });

                try {
                    const currentUser = await getMe(token);

                    if (get().token === token) {
                        set({ user: currentUser });
                    }
                } catch (error) {
                    if (get().token !== token) {
                        return;
                    }

                    if (
                        axios.isAxiosError(error) &&
                        error.response?.status === 401
                    ) {
                        get().logout();
                    } else {
                        set({ error: getErrorMessage(error) });
                    }
                } finally {
                    set({ isLoading: false });
                }
            },

            // Очищ поми
            clearError: () => {
                set({ error: null });
            },
        }),

        {
            name: config.useMock
                ? "domix_mock_auth"
                : "domix_auth",

            storage: createJSONStorage(() => localStorage),

            partialize: (state) => ({
                user: state.user,
                token: state.token,
                expiresAt: state.expiresAt,
            }),
        }
    )
);