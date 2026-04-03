import {z} from "zod";

export const loginSchema = z.object({
    email: z.email("Вкажи коректний email"),
    password: z.string().min(1, "Пароль обов'язковий"),
});

export type LoginFormData = z.infer<typeof loginSchema>;
