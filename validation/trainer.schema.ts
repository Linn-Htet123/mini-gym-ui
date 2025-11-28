import { z } from "zod";

export const trainerSchema = z.object({
  name: z.string().min(1),
  specialization: z.string().min(1),
  price_per_month: z.string().min(1),
  bio: z.string().optional(),
});
