// src/lib/localDB/utils.ts
import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export const LS_KEYS = {
  jobs: "mock_jobs",
  candidates: "mock_candidates",
  users: "mock_users",
  currentUser: "mock_current_user",
  magicLinkUser: "mock_magic_link_user",
};

export function getData<T>(key: string): T[] {
  if (typeof window === "undefined") return [];
  const raw = localStorage.getItem(key);
  return raw ? JSON.parse(raw) : [];
}

export function setData<T>(key: string, data: T[]) {
  if (typeof window === "undefined") return;
  localStorage.setItem(key, JSON.stringify(data));
}

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}