import { createClient } from "@supabase/supabase-js";
import { notifyOwner } from "@lovable.dev/email-js";
import type { z } from "zod";
import type { Database } from "@/integrations/supabase/types";
import { puppies } from "@/data/puppies";
import { findPuppy, orderSchema, waitlistSchema } from "./enquiries";

function publicClient() {
  const key = process.env["SUPABASE_PUBLISHABLE_KEY"]!;
  return createClient<Database>(process.env["SUPABASE_URL"]!, key, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: { fetch: (input, init) => {
      const headers = new Headers(init?.headers);
      if (key.startsWith("sb_") && headers.get("Authorization") === `Bearer ${key}`) headers.delete("Authorization");
      headers.set("apikey", key);
      return fetch(input, { ...init, headers });
    } },
  });
}
export async function saveOrder(data: z.infer<typeof orderSchema>) {
  if (data.trap) return { ok: true };
  const puppy = findPuppy(puppies, data.puppy_id);
  if (data.puppy_id && !puppy) return { ok: false };
  const id = crypto.randomUUID();
  const { error } = await publicClient().from("order_requests").insert({
    id, full_name: data.full_name, email: data.email, phone: data.phone || null,
    city_state: data.city_state || null, puppy_id: puppy?.id ?? null, puppy_name: puppy?.name ?? null,
    delivery_method: data.delivery_method, notes: data.notes || null,
  });
  if (error) return { ok: false };
  await notifyOwner({ subject: "New Golden Sunny Tail order request", text: `A new adoption request is saved.\nCustomer: ${data.full_name}\nEmail: ${data.email}\nPhone: ${data.phone}\nPuppy: ${puppy?.name ?? "Not selected"}\nDelivery: ${data.delivery_method}\nHome: ${data.notes}\n\nView all details in your private /admin area.`, replyTo: data.email }, { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `order-${id}` });
  return { ok: true };
}
export async function saveWaitlist(data: z.infer<typeof waitlistSchema>) {
  if (data.trap) return { ok: true };
  const id = crypto.randomUUID();
  const { error } = await publicClient().from("litter_waitlist").insert({ id, full_name: data.full_name, email: data.email, phone: data.phone || null, preferences: data.preferences || null });
  if (error) return { ok: false };
  await notifyOwner({ subject: "New Golden Sunny Tail waitlist request", text: `Upcoming-litter interest recorded.\nName: ${data.full_name}\nEmail: ${data.email}\nPhone: ${data.phone}\nPreferences: ${data.preferences}`, replyTo: data.email }, { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `waitlist-${id}` });
  return { ok: true };
}
