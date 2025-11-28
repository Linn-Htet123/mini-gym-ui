/* eslint-disable no-undef */
"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { trainerService } from "@/services/trainer.service";

export function useGetTrainers(params: {
  page: number;
  limit: number;
  search?: string;
}) {
  return useQuery({
    queryKey: ["trainers", params],
    queryFn: () => trainerService.getAll(params),
  });
}

export function useCreateTrainer() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload: {
      name: string;
      specialization: string;
      bio?: string;
      price_per_month: number;
    }) => trainerService.create(payload),
    onSuccess: (data) => {
      toast.success(data.message || "Trainer created");
      qc.invalidateQueries({ queryKey: ["trainers"] });
    },
    onError: (err: any) => {
      toast.error(err?.response?.data?.message || "Failed to create trainer");
    },
  });
}

export function useCreateTrainerSubscription() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (formData: FormData) =>
      trainerService.createSubscription(formData),
    onSuccess: (data) => {
      toast.success(
        data.message || "Trainer subscription purchased successfully"
      );
      queryClient.invalidateQueries({ queryKey: ["trainer-subscriptions"] });
    },
    onError: (error: any) => {
      toast.error(
        error?.response?.data?.message || "Failed to purchase subscription"
      );
    },
  });
}

export function useGetTrainer(id: string) {
  return useQuery({
    queryKey: ["trainer", id],
    queryFn: () => trainerService.getTrainer(id),
    enabled: !!id,
  });
}

export function useUpdateTrainer() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      payload,
    }: {
      id: string;
      payload: {
        name?: string;
        specialization?: string;
        bio?: string;
        price_per_month?: number;
      };
    }) => trainerService.updateTrainer(id, payload),
    onSuccess: (data) => {
      toast.success(data.message || "Trainer updated");
      qc.invalidateQueries({ queryKey: ["trainers"] });
    },
    onError: (err: any) => {
      toast.error(err?.response?.data?.message || "Failed to update trainer");
    },
  });
}

export function useDeleteTrainer() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => trainerService.deleteTrainer(id),
    onSuccess: (data) => {
      toast.success(data.message || "Trainer deleted");
      qc.invalidateQueries({ queryKey: ["trainers"] });
    },
    onError: (err: any) => {
      toast.error(err?.response?.data?.message || "Failed to delete trainer");
    },
  });
}
