import { api } from "@/lib/axios";

export const membershipPackageService = {
  getActive: async () => {
    const response = await api.get("/membership-packages/active");
    return response.data;
  },
  getOne: async (id: string) => {
    return api.get(`/membership-packages/${id}`).then((res) => res.data);
  },
  getAll: async (params: { page: number; limit: number; search?: string }) => {
    const res = await api.get("/membership-packages", { params });
    return res.data;
  },
  create: async (payload: {
    title: string;
    description: string;
    price: number;
    duration_days: number;
  }) => {
    const res = await api.post("/membership-packages", payload);
    return res.data;
  },
  update: async (id: string, payload: any) => {
    return api
      .patch(`/membership-packages/${id}`, payload)
      .then((res) => res.data);
  },

  updateStatus: async (id: string, data: { is_active: boolean }) => {
    return api
      .patch(`/membership-packages/status/${id}`, data)
      .then((res) => res.data);
  },

  delete: async (id: string) => {
    return api.delete(`/membership-packages/${id}`).then((res) => res.data);
  },
};
