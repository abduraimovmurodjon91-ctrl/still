"use client"
import { FormField } from "@/app/components/ui/formField";
import { signUpSchema, signUpValue } from "@/app/features/auth/schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight } from "lucide-react";
import { useForm } from "react-hook-form";


export default function SignUp() {
    const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<signUpValue>({
        resolver: zodResolver(signUpSchema), mode: "onTouched"
    })

    async function onSubmit(values:signUpValue) {
        await new Promise((resolve) => setTimeout(resolve, 800))
        console.log(values)
    }
    return (
        <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-7 items-start mt-8">
            <FormField label="Email" id="email" type="email" autoComplete="email" placeholder="you@example.com" error={errors.email?.message} {...register("email")} />
            <FormField label="Password" id="password" type="password" autoComplete="new-password" placeholder="At least 8 characters" error={errors.password?.message} {...register("password")} />
            <button disabled={isSubmitting} type="submit" className="px-2 py-2 rounded-lg bg-gold text-base w-full mt-5 flex gap-2 items-center justify-center">{isSubmitting ? "Creating" : "Create account"}<ArrowRight /></button>
        </form>
    )
}