import { useState } from "react";

import lockIcon from "../assets/icons/svg/emerald/lock.svg";
import eyeIcon from "../assets/icons/svg/emerald/eye.svg";
import eyeOffIcon from "../assets/icons/svg/emerald/eye-off.svg";

interface PasswordInputProps {
    value: string;
    onChange: (value: string) => void;
    error?: string;
    autoComplete: "current-password" | "new-password";
}

export default function PasswordInput({
    value,
    onChange,
    error,
    autoComplete,
}: PasswordInputProps) {

    const [showPassword, setShowPassword] = useState(false);

    return (
        <div>
            <div
                className={`flex items-center gap-4
                    border rounded-xl px-5 h-16
                    focus-within:border-domix-primary
                    transition-colors
                    ${error ? "border-red-500" : "border-gray-300"}`}
            >
                <img
                    src={lockIcon}
                    alt=""
                    className="w-6 h-6"
                />

                <input
                    type={showPassword ? "text" : "password"}
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    placeholder="Пароль"
                    aria-label="Пароль"
                    autoComplete={autoComplete}
                    className="flex-1 min-w-0 bg-transparent
                        outline-none text-lg"
                />

                <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={
                        showPassword
                            ? "Приховати пароль"
                            : "Показати пароль"
                    }
                >
                    <img
                        src={showPassword ? eyeOffIcon : eyeIcon}
                        alt=""
                        className="w-6 h-6"
                    />
                </button>

            </div>

            {error && (
                <p className="text-red-500 text-sm mt-2">
                    {error}
                </p>
            )}
        </div>
    );
}