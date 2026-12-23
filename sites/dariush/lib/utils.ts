import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function playSound(
  _name: string,
  _options?: { emphasis?: "subtle" | "strong"; direction?: "forward" | "back" }
) {
  // Placeholder for interaction sounds. Drop in an audio sprite
  // here (or a tiny WebAudio click) if you want the same feedback.
}
