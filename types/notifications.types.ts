export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  type: string;
  data?: Record<string, unknown> | null;
  is_read: boolean;
  created_at: string;
}
