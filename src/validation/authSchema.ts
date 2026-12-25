import { z } from "zod";

export const loginSchema = z.object({
    email: z
        .string()
        .trim()
        .min(1, "Введіть електронну пошту")
        .email("Некоректна електронна пошта"),

    password: z
        .string()
        .min(1, "Введіть пароль"),
});

export const registerSchema = z.object({
    displayName: z
        .string()
        .trim()
        .min(2, "Ім'я повинно містити мінімум 2 символи")
        .max(50, "Ім'я занадто довге"),

    email: z
        .string()
        .trim()
        .min(1, "Введіть електронну пошту")
        .email("Некоректна електронна пошта"),

    password: z
        .string()
        .min(6, "Пароль повинен містити мінімум 6 символів"),
});

export type LoginFormData = z.infer<typeof loginSchema>;

export type RegisterFormData = z.infer<typeof registerSchema>;