"use client";

import { useNotificationSocket } from "@/hooks/useNotificationsSocket";

export default function NotificationListener() {
  useNotificationSocket(() => {});
  return null;
}
