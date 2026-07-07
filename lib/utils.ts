import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Łączy klasy Tailwind i rozwiązuje konflikty (np. `px-2 px-4` -> `px-4`).
 * Większość komponentów z Claude Design / shadcn używa właśnie `cn(...)`.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
