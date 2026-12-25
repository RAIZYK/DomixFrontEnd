import { apiClient } from "./client";
import { ENDPOINTS } from "./endpoints";
import { config } from "../config/env";

import type {
    User,
    LoginRequest,
    RegisterRequest,
    AuthResponse,
} from "../types/auth";

import {
    mockLogin,
    mockRegister,
    mockMe,
} from "../mocks/authMock";

// Реєстрація
export async function register(
    data: RegisterRequest
): Promise<User> {

    if (config.useMock) {
        return mockRegister(data);
    }

    const response = await apiClient.post<User>(
        ENDPOINTS.auth.register,
        data
    );

    return response.data;
}

// Вхід
export async function login(
    data: LoginRequest
): Promise<AuthResponse> {

    if (config.useMock) {
        return mockLogin(data);
    }

    const response = await apiClient.post<AuthResponse>(
        ENDPOINTS.auth.login,
        data
    );

    return response.data;
}

// Поточний користувач
export async function getMe(
    token: string
): Promise<User> {

    if (config.useMock) {
        return mockMe(token);
    }

    const response = await apiClient.get<User>(
        ENDPOINTS.auth.me,
        {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        }
    );

    return response.data;
}