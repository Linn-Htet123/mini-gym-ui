import { z } from "zod";

export const membershipPackageSchema = z.object({
  title: z.string().min(2, "Title must be at least 2 characters"),
  description: z.string().min(5, "Description must be at least 5 characters"),
  price: z
    .string()
    .refine((val) => !isNaN(Number(val)) && Number(val) > 0, "Invalid price"),
  duration_days: z
    .string()
    .refine(
      (val) => Number(val) > 0,
      "Duration must be a valid positive number"
    ),
});
