import { z } from "zod"

export const loginFormSchema = z.object({
  email: z
    .string({ required_error: "auth.formValidation.email_required" })
    .email({ message: "auth.formValidation.email_invalid" })
    .min(1, { message: "auth.formValidation.email_required" })
    .max(255, { message: "auth.formValidation.email_too_long" })
    .trim(),

  password: z
    .string({ required_error: "auth.formValidation.password_required" })
    .min(8, { message: "auth.formValidation.password_too_short" })
    .max(255, { message: "auth.formValidation.password_too_long" }),
})

// ✅ This is now ONLY: email & password
export type LoginFormType = z.infer<typeof loginFormSchema>
