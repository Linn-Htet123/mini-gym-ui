import { api } from "@/lib/axios";

export const membershipPackageService = {
  getActive: async () => {
    const response = await api.get("/membership-packages/active");
    return response.data;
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
};
