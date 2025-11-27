import { z } from "zod";

export const rejectRegistrationSchema = z.object({
  reason: z.string().min(3, "Reason must be at least 3 characters"),
});
