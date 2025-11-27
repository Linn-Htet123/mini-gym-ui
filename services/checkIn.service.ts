import { api } from "@/lib/axios";

export const checkInService = {
  checkIn: async (memberId: string) => {
    const res = await api.post("/check-ins", { memberId });
    return res.data;
  },
};
