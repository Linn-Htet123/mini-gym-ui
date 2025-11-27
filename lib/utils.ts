import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import dayjs from "dayjs";
import duration from "dayjs/plugin/duration";
import relativeTime from "dayjs/plugin/relativeTime";
import env from "@/constants/env";

dayjs.extend(duration);
dayjs.extend(relativeTime);

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function convertDaysToMonthDays(totalDays: number) {
  const months = Math.floor(totalDays / 30);
  const days = totalDays % 30;

  const parts: string[] = [];

  if (months > 0) {
    parts.push(`${months} month${months > 1 ? "s" : ""}`);
  }

  if (days > 0) {
    parts.push(`${days} day${days > 1 ? "s" : ""}`);
  }

  if (parts.length === 0) return "0 days";

  return parts.join(" ");
}

export function formatTimeAgo(date: string | dayjs.Dayjs): string {
  return dayjs(date).fromNow();
}

export function getImageUrl(path: string) {
  return `${env.IMAGE_URL}${path}`;
}
