/* eslint-disable react-hooks/set-state-in-effect */
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  useMyNotifications,
  useMarkAsRead,
  useMarkAllAsRead,
  useDeleteNotification,
} from "@/hooks/useNotifications";
import { useNotificationSocket } from "@/hooks/useNotificationsSocket";
import { formatTimeAgo } from "@/lib/utils";
import { Bell, Check, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";

export default function NotificationsPage() {
  const { data, isLoading, isError } = useMyNotifications();
  const [items, setItems] = useState<any[]>([]);
  const markAsRead = useMarkAsRead();
  const markAllAsRead = useMarkAllAsRead();
  const deleteNotification = useDeleteNotification();

  useEffect(() => {
    if (data) setItems(data);
  }, [data]);
  useNotificationSocket((notif) => {
    setItems((prev) => [notif, ...prev]);
  });

  if (isLoading)
    return (
      <div className="p-6 space-y-4">
        {[...Array(5)].map((_, i) => (
          <Skeleton key={i} className="h-20 w-full rounded-lg" />
        ))}
      </div>
    );

  if (isError)
    return (
      <div className="text-red-500 p-6 text-lg font-semibold">
        Failed to load notifications
      </div>
    );

  const notifications = items || [];

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold flex items-center gap-2">
          <Bell size={28} /> Notifications
        </h1>

        {notifications.some((n: any) => !n.is_read) && (
          <Button variant="outline" onClick={() => markAllAsRead.mutate()}>
            Mark All as Read
          </Button>
        )}
      </div>

      <div className="space-y-3">
        {notifications.map((n: any) => (
          <div
            key={n.id + n.title}
            className={`flex gap-4 p-4 rounded-xl border cursor-pointer transition ${
              !n.is_read
                ? "bg-blue-50 border-blue-200"
                : "bg-white hover:bg-gray-50"
            }`}
          >
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center text-white text-sm ${
                !n.is_read ? "bg-blue-600" : "bg-gray-400"
              }`}
            >
              <Bell size={20} />
            </div>

            <div className="flex-1">
              <div className="flex justify-between items-start">
                <p className="font-medium text-base">{n.title ?? "System"}</p>
                <Button
                  size="sm"
                  variant="link"
                  onClick={() => deleteNotification.mutate(n.id)}
                  className="flex items-center gap-1 p-0 cursor-pointer"
                >
                  <Trash2 size={14} className="text-red-500" />
                </Button>
              </div>

              <p className="text-sm text-gray-700">{n.message}</p>
              <span className="text-xs text-gray-500">
                {formatTimeAgo(n.created_at)}
              </span>

              <div className="flex gap-3 mt-3">
                {!n.is_read && (
                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={() => markAsRead.mutate(n.id)}
                    className="flex items-center gap-1"
                  >
                    <Check size={14} /> Mark Read
                  </Button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {notifications.length === 0 && (
        <p className="text-gray-500 text-center mt-10 text-lg">
          No notifications yet.
        </p>
      )}
    </div>
  );
}
