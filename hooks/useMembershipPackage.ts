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

export function useGetMembershipPackage(id: string) {
  return useQuery({
    queryKey: ["membership-package", id],
    queryFn: () => membershipPackageService.getOne(id),
    enabled: !!id,
  });
}

export function useUpdateMembershipPackage() {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: any }) =>
      membershipPackageService.update(id, payload),
    onSuccess: (data) => {
      toast.success(data.message || "Package updated");
      qc.invalidateQueries({ queryKey: ["membership-packages"] });
    },
    onError: (err: any) => {
      toast.error(err?.response?.data?.message || "Failed to update package");
    },
  });
}

export function useUpdateMembershipPackageStatus() {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: ({ id, is_active }: { id: string; is_active: boolean }) =>
      membershipPackageService.updateStatus(id, { is_active }),
    onSuccess: (data) => {
      toast.success(data.message || "Status updated");
      qc.invalidateQueries({ queryKey: ["membership-packages"] });
    },
    onError: (err: any) => {
      toast.error(err?.response?.data?.message || "Failed to update status");
    },
  });
}

export function useDeleteMembershipPackage() {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => membershipPackageService.delete(id),
    onSuccess: (data) => {
      toast.success(data.message || "Package deleted");
      qc.invalidateQueries({ queryKey: ["membership-packages"] });
    },
    onError: (err: any) => {
      toast.error(err?.response?.data?.message || "Failed to delete package");
    },
  });
}
