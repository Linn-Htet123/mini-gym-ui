import { api } from "@/lib/axios";

export const membersService = {
  getAll: async (params: { page: number; limit: number; search?: string }) => {
    const res = await api.get("/members", { params });
    return res.data;
  },
};
