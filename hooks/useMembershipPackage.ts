"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { membershipPackageService } from "@/services/membershipPackage.service";

export function useActiveMembershipPackages() {
  return useQuery({
    queryKey: ["membership-packages", "active"],
    queryFn: membershipPackageService.getActive,
  });
}

export function useCreateMembershipPackage() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: {
      title: string;
      description: string;
      price: number;
      duration_days: number;
    }) => membershipPackageService.create(payload),

    onSuccess: (data) => {
      toast.success(data.message || "Membership package created");
      queryClient.invalidateQueries({ queryKey: ["membership-packages"] });
    },

    onError: (error: any) => {
      toast.error(error?.response?.data?.message || "Failed to create package");
    },
  });
}

export function useGetMembershipPackageList(params: {
  page: number;
  limit: number;
  search: string;
}) {
  return useQuery({
    queryKey: ["membership-packages", params],
    queryFn: () => membershipPackageService.getAll(params),
  });
}
