import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
export function slugify(text: string): string {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/[\s\W-]+/g, "-")
    .replace(/^-+|-+$/g, "");   
}

export function formatData(data: Date): string {
  
  return Intl.DateTimeFormat('em-US', {
    month: 'long',
    day: 'numeric',
    year : 'numeric'
  }).format(data)
}
