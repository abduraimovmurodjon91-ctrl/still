import { z } from "zod";

const email = z.string().trim().toLowerCase().email("enter a valid email")


export const registerSchema = z.object({
    email,
    password: z.string().min(8, "At least 8 characters").max(128, "At most 128 characters")
})

export const loginSchema = z.object({
    email,
    password:z.string().min(1, "Password is required").max(128)
})


export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>