import {z} from "zod"

export const registerSchema = z.object({
    fullName: z.string().trim().min(1,"Full name is required").max(150,"Full name cannot exceed 150 characters"),

    email:z.email("Invalid email address").max(255,"Email cannot exceed 255 characters").transform((email)=>email.toLowerCase()),

    password: z.string().min(12,"Password must be at least 12 characters").max(128,"Password cannot exceed 128 characters")

})

export const loginSchema = z.object({
    email:z.email("Invalid email adress").max(255,"Email cannot exceed 255 characters").transform((email)=>email.toLowerCase()),

    password: z.string().min(1,"Password is required").max(128,"Invalid credentials"),
})

export type RegisterInput =  z.infer<typeof registerSchema>
export type LoginInput =  z.infer<typeof loginSchema>