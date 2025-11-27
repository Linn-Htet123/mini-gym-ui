/* eslint-disable no-undef */
"use client";

import { memberPackageRegistrationService } from "@/services/membershipPackage-register.service";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

export const useMemberPackageRegistration = () => {
  return useMutation({
    mutationFn: async (payload: {
      packageId: string;
      memberId: string;
      file: File;
    }) => {
      const formData = new window.FormData();
      formData.append("packageId", payload.packageId);
      formData.append("memberId", payload.memberId);
      formData.append("payment_screenshot", payload.file);

      return memberPackageRegistrationService.register(formData);
    },
  });
};

export function useMyMemberRegistrations() {
  return useQuery({
    queryKey: ["member", "package-registrations"],
    queryFn: memberPackageRegistrationService.getMyRegistrations,
  });
}
export function useRegistrationList(params: {
  page: number;
  limit: number;
  search: string;
}) {
  return useQuery({
    queryKey: ["registration-list", params],
    queryFn: () => memberPackageRegistrationService.getAll(params),
  });
}

export function useApproveRegistration() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => memberPackageRegistrationService.approve(id),

    onSuccess: (data) => {
      toast.success(data.message || "Approved");

      queryClient.invalidateQueries({ queryKey: ["registration-list"] });
    },

    onError: (err: any) => {
      toast.error(err?.response?.data?.message || "Approve failed");
    },
  });
}

export function useRejectRegistration() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, reason }: { id: string; reason: string }) =>
      memberPackageRegistrationService.reject(id, {
        rejection_reason: reason,
      }),

    onSuccess: (data) => {
      toast.success(data.message || "Rejected");

      queryClient.invalidateQueries({ queryKey: ["registration-list"] });
    },

    onError: (err: any) => {
      toast.error(err?.response?.data?.message || "Reject failed");
    },
  });
}
