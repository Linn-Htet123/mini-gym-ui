"use client";

import { checkInService } from "@/services/checkIn.service";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";

export function useCheckIn() {
  return useMutation({
    mutationFn: (memberId: string) => checkInService.checkIn(memberId),
    onSuccess: (data) => {
      toast.success(data.message);
    },
    onError: (error: any) => {
      console.error("Check-in failed:", error?.response?.data.message || error);
      toast.error(error?.response?.data.message || "Check in failed");
    },
  });
}
