import { z } from "zod";

export const loginSchema = z.object({
    email: z.string().min(1, "Email is required").email("Enter a valid email"),
    password:z.string().min(1, "Password is required")
})

export const signUpSchema = z.object({
    email:z.string().min(1, "Email is required").email("Enter a valid email"),
    password: z.string().min(8, "At least 8 characters").max(72, "At most 72 characters")
})

export type loginValuez = z.infer< typeof loginSchema>
export type signUpValue  = z.infer<typeof signUpSchema>