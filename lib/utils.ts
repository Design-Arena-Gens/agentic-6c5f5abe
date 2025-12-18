import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const INDUSTRIES = [
  "E-commerce", "Real Estate", "Restaurant", "Healthcare", "Education",
  "Legal", "Fitness", "Photography", "Consulting", "SaaS",
  "Agency", "Portfolio", "Blog", "Travel", "Automotive",
  "Fashion", "Non-Profit", "Entertainment", "Finance", "Technology",
  "Beauty", "Construction", "Events", "Interior Design"
] as const;

export const THEMES = [
  "Modern Minimal", "Bold & Vibrant", "Dark Mode", "Glassmorphism", "Neumorphism",
  "Gradient Flow", "Corporate Professional", "Creative Agency", "Luxury Premium",
  "Tech Startup", "Eco Green", "Retro Vintage", "Brutalist", "Elegant Classic",
  "Playful Fun", "Industrial", "Scandinavian", "Cyberpunk", "Art Deco", "Bauhaus"
] as const;

export type Industry = typeof INDUSTRIES[number];
export type Theme = typeof THEMES[number];
