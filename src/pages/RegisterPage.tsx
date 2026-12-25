import { useState, useEffect } from "react";
import type { FormEvent } from "react";

import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import { useAuthStore } from "../store/authStore";
import { registerSchema } from "../validation/authSchema";

import PasswordInput from "../components/PasswordInput";

import registerImage from "../assets/images/register.png";
import mailIcon from "../assets/icons/svg/emerald/mail.svg";
import userIcon from "../assets/icons/svg/emerald/account.svg";

export default function RegisterPage() {

    const navigate = useNavigate();

    const {
        register,
        isLoading,
        error,
        clearError,
    } = useAuthStore();

    const [displayName, setDisplayName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [errors, setErrors] = useState<{
        displayName?: string;
        email?: string;
        password?: string;
    }>({});

    useEffect(() => {
        clearError();
    }, [clearError]);

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        clearError();
        setErrors({});

        const result = registerSchema.safeParse({
            displayName,
            email,
            password,
        });

        if (!result.success) {
            const fields = result.error.flatten().fieldErrors;

            setErrors({
                displayName: fields.displayName?.[0],
                email: fields.email?.[0],
                password: fields.password?.[0],
            });

            return;
        }

        const success = await register(result.data);

        if (success) {
            toast.success("Реєстрація успішна!");
            navigate("/login");
        }
    }

    return (
        <section className="flex items-center justify-center
            min-h-[calc(100vh-160px)] py-6">

            <div className="grid md:grid-cols-2 w-full
                max-w-[1250px] overflow-hidden
                rounded-3xl shadow-lg
                bg-[#FCFAF4]">

                {/* Фотографія */}
                <div className="hidden md:block relative">

                    <img
                        src={registerImage}
                        alt="Зелені рушники та ароматичний дифузор"
                        className="absolute inset-0
                            w-full h-full object-cover"
                    />

                </div>

                {/* Форма реєстрації */}
                <div className="flex flex-col justify-center
                    px-6 py-12 lg:px-16 lg:py-16
                    md:min-h-[620px]">

                    <h1 className="text-4xl lg:text-5xl
                        font-bold mb-10">
                        Реєстрація
                    </h1>

                    <form
                        onSubmit={handleSubmit}
                        noValidate
                        className="flex flex-col gap-5"
                    >

                        {/* Ім'я */}
                        <div>

                            <div className={`flex items-center gap-4
                                border rounded-xl px-5 h-16
                                focus-within:border-domix-primary
                                ${errors.displayName
                                    ? "border-red-500"
                                    : "border-gray-300"}`}
                            >
                                <img
                                    src={userIcon}
                                    alt=""
                                    className="w-6 h-6"
                                />

                                <input
                                    type="text"
                                    placeholder="Ім'я"
                                    aria-label="Ім'я"
                                    autoComplete="name"
                                    value={displayName}
                                    onChange={(e) =>
                                        setDisplayName(e.target.value)
                                    }
                                    className="flex-1 min-w-0
                                        bg-transparent outline-none text-lg"
                                />

                            </div>

                            {errors.displayName && (
                                <p className="text-red-500 text-sm mt-2">
                                    {errors.displayName}
                                </p>
                            )}

                        </div>

                       
                        <div>

                            <div className={`flex items-center gap-4
                                border rounded-xl px-5 h-16
                                focus-within:border-domix-primary
                                ${errors.email
                                    ? "border-red-500"
                                    : "border-gray-300"}`}
                            >
                                <img
                                    src={mailIcon}
                                    alt=""
                                    className="w-6 h-6"
                                />

                                <input
                                    type="email"
                                    placeholder="Електронна пошта"
                                    aria-label="Електронна пошта"
                                    autoComplete="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="flex-1 min-w-0
                                        bg-transparent outline-none text-lg"
                                />

                            </div>

                            {errors.email && (
                                <p className="text-red-500 text-sm mt-2">
                                    {errors.email}
                                </p>
                            )}

                        </div>

                        
                        <PasswordInput
                            value={password}
                            onChange={setPassword}
                            error={errors.password}
                            autoComplete="new-password"
                        />

                        {error && (
                            <p
                                role="alert"
                                className="text-red-500 text-center"
                            >
                                {error}
                            </p>
                        )}

                        
                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full h-16 rounded-xl
                                bg-domix-primary text-white
                                text-xl font-semibold
                                hover:bg-domix-accent
                                transition-colors
                                disabled:opacity-50"
                        >
                            {isLoading
                                ? "Реєстрація..."
                                : "Зареєструватися"}
                        </button>

                        
                        <div className="text-center text-base lg:text-lg">

                            Вже маєте акаунт?{" "}

                            <Link
                                to="/login"
                                className="text-domix-primary
                                    font-semibold underline
                                    hover:text-domix-accent"
                            >
                                Увійти
                            </Link>

                        </div>

                    </form>

                </div>

            </div>

        </section>
    );
}