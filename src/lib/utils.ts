import { clsx, type ClassValue } from "clsx";
import dayjs from "dayjs";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(date?: string, isShowDate?: boolean): string {
  if (!date) {
    return "";
  }
  return dayjs(date).format(isShowDate ? "YYYY-MM-DD HH:mm:ss" : "YYYY-MM-DD");
}
