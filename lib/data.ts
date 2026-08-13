// Single entry point the app imports from. Uses real Supabase queries when
// env vars are configured, falls back to mock data otherwise — so the app
// keeps working out of the box before a real Supabase project exists, and
// switches over automatically the moment .env.local is filled in.
import { EventRecord } from "./types";
import * as mock from "./mock-data";
import * as real from "./queries";

const configured = Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);

export async function getEventBySlug(slug: string): Promise<EventRecord | null> {
  return configured ? real.getEventBySlugReal(slug) : mock.getEventBySlug(slug);
}

export async function getEventById(id: string): Promise<EventRecord | null> {
  return configured ? real.getEventByIdReal(id) : mock.getEventById(id);
}

export const submitRsvp = real.submitRsvp;
export const publishEvent = real.publishEvent;
export const checkInGuest = real.checkInGuest;
export const sendReminder = real.sendReminder;
export const isSupabaseConfigured = () => configured;

export async function getGuestById(guestId: string) {
  if (!configured) return null; // no personalized-link demo in mock mode
  return real.getGuestById(guestId);
}
