import { z } from "zod";

export const waitlistSchema = z.object({
  full_name: z.string().trim().min(1).max(200),
  email: z.string().trim().email().max(255),
  phone: z.string().trim().max(50),
  preferences: z.string().trim().max(2000),
  trap: z.string().max(200).default(""),
});
export const orderSchema = z.object({
  full_name: z.string().trim().min(1).max(200),
  email: z.string().trim().email().max(255),
  phone: z.string().trim().max(50),
  city_state: z.string().trim().max(200),
  puppy_id: z.string().max(100),
  delivery_method: z.enum(["pickup", "ground", "flight"]),
  notes: z.string().trim().max(5000),
  trap: z.string().max(200).default(""),
});
export function findPuppy<T extends { id: string }>(items: T[], id: string) {
  return items.find((puppy) => puppy.id === id);
}
