import { useState, useEffect } from "react";
import type { FormEvent } from "react";

import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import { useAuthStore } from "../store/authStore";
import { loginSchema } from "../validation/authSchema";

import PasswordInput from "../components/PasswordInput";

import loginImage from "../assets/images/login.png";
import mailIcon from "../assets/icons/svg/emerald/mail.svg";

export default function LoginPage() {

    const navigate = useNavigate();

    const {
        login,
        isLoading,
        error,
        clearError,
    } = useAuthStore();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [errors, setErrors] = useState<{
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

        const result = loginSchema.safeParse({
            email,
            password,
        });

        if (!result.success) {
            const fields = result.error.flatten().fieldErrors;

            setErrors({
                email: fields.email?.[0],
                password: fields.password?.[0],
            });

            return;
        }

        const success = await login(result.data);

        if (success) {
            toast.success("Ви успішно увійшли");
            navigate("/");
        }
    }

    return (
        <section className="flex items-center justify-center
            min-h-[calc(100vh-160px)] py-6">

            <div className="grid md:grid-cols-2 w-full
                max-w-[1250px] overflow-hidden
                rounded-3xl shadow-lg
                bg-[#FCFAF4]">

                
                <div className="hidden md:block relative">

                    <img
                        src={loginImage}
                        alt="Настільна лампа та домашній декор"
                        className="absolute inset-0
                            w-full h-full object-cover"
                    />

                </div>

               
                <div className="flex flex-col justify-center
                    px-6 py-12 lg:px-16 lg:py-20
                    md:min-h-[570px]">

                    <h1 className="text-4xl lg:text-5xl
                        font-bold mb-10">
                        Вхід
                    </h1>

                    <form
                        onSubmit={handleSubmit}
                        noValidate
                        className="flex flex-col gap-6"
                    >

                        {/* Електронна пошта */}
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
                            autoComplete="current-password"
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
                            {isLoading ? "Вхід..." : "Увійти"}
                        </button>

                       
                        <div className="text-center text-base
                            lg:text-lg">

                            Ще не маєте акаунта?{" "}

                            <Link
                                to="/register"
                                className="text-domix-primary
                                    font-semibold underline
                                    hover:text-domix-accent"
                            >
                                Зареєструватися
                            </Link>

                        </div>

                    </form>

                </div>

            </div>

        </section>
    );
}