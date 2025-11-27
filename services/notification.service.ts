import { api } from "@/lib/axios";

export const notificationService = {
  getMyNotifications: async () => {
    const res = await api.get("/notifications");
    return res.data.data; // return ONLY data array
  },

  getUnread: async () => {
    const res = await api.get("/notifications/unread");
    return res.data.data;
  },

  markAsRead: async (id: string) => {
    const res = await api.patch(`/notifications/${id}/read`);
    return res.data;
  },

  markAllAsRead: async () => {
    const res = await api.patch(`/notifications/read-all`);
    return res.data;
  },

  delete: async (id: string) => {
    const res = await api.delete(`/notifications/${id}`);
    return res.data;
  },
};
