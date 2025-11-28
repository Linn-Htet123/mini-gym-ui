"use client";

import env from "@/constants/env";
import { getLocalStorage } from "@/lib/localstorage";
import { useEffect } from "react";
import { io, Socket } from "socket.io-client";
import { useAuth } from "./useAuth";
import { toast } from "sonner";

let socket: Socket | null = null;

export function useNotificationSocket(onMessage: (data: any) => void) {
  const { isAdmin, isMember } = useAuth();
  useEffect(() => {
    const token = typeof window !== "undefined" ? getLocalStorage("token") : "";

    socket = io(`${env.SOCKET_URL}/notifications`, {
      auth: { token },
      transports: ["websocket", "polling"],
    });

    socket.on("connect", () => {
      console.info("Connected to Notifications WS:");
    });

    socket.on("notification", (data) => {
      console.info("New Notification:", data);
      if (isMember) {
        onMessage(data);
        toast.info(data.title || "New Notification", {
          description: data.description || "",
        });
      }
      return;
    });

    socket.on("admin_notification", (data) => {
      console.info("Admin Broadcast:", data);
      if (isAdmin) {
        onMessage(data);
        toast.info(data.title || "Admin Notification", {
          description: data.description || "",
        });
      }
      return;
    });

    socket.on("system_announcement", (data) => {
      console.info("System Message:", data);
      toast.info(data.title);
    });

    socket.on("pong", (d) => {
      console.info("Pong:", d);
    });

    return () => {
      socket?.disconnect();
    };
  }, [onMessage]);
}

export function sendPing() {
  socket?.emit("ping", {});
}
