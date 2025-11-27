/* eslint-disable no-undef */
import { api } from "@/lib/axios";

export const memberPackageRegistrationService = {
  register: async (formData: FormData) => {
    const response = await api.post(
      "/member-packages-registrations/",
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );

    return response.data;
  },
  getMyRegistrations: async () => {
    const res = await api.get("/member-packages-registrations/member");
    return res.data;
  },
  getAll: async (params: { page: number; limit: number }) => {
    const res = await api.get("/member-packages-registrations", { params });
    return res.data;
  },

  approve: async (id: string) => {
    const res = await api.post(`/member-packages-registrations/${id}/approve`);
    return res.data;
  },

  reject: async (id: string, payload: { rejection_reason: string }) => {
    const res = await api.post(
      `/member-packages-registrations/${id}/reject`,
      payload
    );
    return res.data;
  },
};
