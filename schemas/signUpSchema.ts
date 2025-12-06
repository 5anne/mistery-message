import z, { email } from "zod";

export const usernameValidation = z
    .string()
    .min(5, "Username must be more than 5 characters!")
    .max(15, "Username must not be more than 15 characters!");

export const signUpSchema = z.object({
    username: usernameValidation,
    email: z.string().email({ message: "Invalid Email Address!" }),
    password: z.string().min(8, { message: "Password must be more than 8 characters!" })
})