/* eslint-disable no-undef */
import { api } from "@/lib/axios";

export const trainerService = {
  getAll: async (params: { page: number; limit: number; search?: string }) => {
    const res = await api.get("/trainers", { params });
    return res.data;
  },

  create: async (payload: {
    name: string;
    specialization: string;
    bio?: string;
    price_per_month: number;
  }) => {
    const res = await api.post("/trainers/create", payload);
    return res.data;
  },
  createSubscription: async (formData: FormData) => {
    const res = await api.post("/trainer-subscriptions", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return res.data;
  },

  createTrainer: async (payload: {
    name: string;
    specialization: string;
    bio?: string;
    price_per_month: number;
  }) => {
    const res = await api.post("/trainers/create", payload);
    return res.data;
  },

  getTrainer: async (id: string) => {
    const res = await api.get(`/trainers/${id}`);
    return res.data.data;
  },

  updateTrainer: async (
    id: string,
    payload: {
      name?: string;
      specialization?: string;
      bio?: string;
      price_per_month?: number;
    }
  ) => {
    const res = await api.patch(`/trainers/${id}/update`, payload);
    return res.data;
  },

  deleteTrainer: async (id: string) => {
    const res = await api.delete(`/trainers/${id}`);
    return res.data;
  },
};
