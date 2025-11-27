import { z } from "zod";

const mmPhoneRegex = /^(09|\+?959)\d{7,9}$/;

export const memberRegisterSchema = z
  .object({
    name: z.string().min(2, "Full name is required"),
    email: z.string().email("Invalid email address"),

    phone: z.string().regex(mmPhoneRegex, "Invalid Myanmar phone number"),

    address: z.string().min(3, "Address is required"),

    emergency_contact: z
      .string()
      .regex(mmPhoneRegex, "Invalid Myanmar phone number"),

    password: z
      .string()
      .min(6, "Password must be at least 6 characters")
      .regex(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,}$/,
        "Password must contain uppercase, lowercase, number, and special character"
      ),

    confirmPassword: z.string().min(6, "Confirm password is required"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });
