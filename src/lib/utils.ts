import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const getRelativeAvatarUrl = (fullUrl: string | undefined | null): string | undefined => {
    if (!fullUrl) return undefined;
    const baseUrl = "http://localhost:3000"; // Assuming this is the backend base URL
    if (fullUrl.startsWith(baseUrl)) {
      return fullUrl.substring(baseUrl.length);
    }
    return fullUrl; // Return as is if it doesn't start with the base URL
  };