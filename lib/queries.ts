import { supabase } from "./supabaseClient";
import { EventRecord, Guest, RsvpStatus } from "./types";

// Real Supabase-backed implementations of the reads/writes the app needs.
// These run against the schema in supabase/schema.sql. lib/data.ts decides
// whether to use these or the mock functions, based on whether Supabase
// env vars are actually set — so this file is safe to import even before
// a real project exists.

function isConfigured() {
  return Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);
}

async function fetchEvent(column: "slug" | "id", value: string): Promise<EventRecord | null> {
  const { data: event, error } = await supabase.from("events").select("*").eq(column, value).single();
  if (error || !event) return null;

  const { data: stages } = await supabase
    .from("event_stages")
    .select("*")
    .eq("event_id", event.id)
    .order("sort_order", { ascending: true });

  const { data: guests } = await supabase
    .from("guests")
    .select("*, households!inner(event_id)")
    .eq("households.event_id", event.id);

  const { data: media } = await supabase
    .from("media")
    .select("*")
    .eq("event_id", event.id)
    .order("sort_order", { ascending: true });

  return {
    id: event.id,
    slug: event.slug,
    title: event.title,
    type: event.type,
    namesDisplay: event.title,
    eventDate: event.event_date,
    city: event.city,
    genderSegregated: event.gender_segregated,
    palette: event.palette,
    note: "",
    stages: (stages ?? []).map((s) => ({
      id: s.id,
      name: s.name,
      date: s.date,
      time: s.time,
      locationName: s.location_name,
      locationUrl: s.location_url,
    })),
    guests: (guests ?? []).map((g) => ({
      id: g.id,
      householdId: g.household_id,
      name: g.name,
      hall: g.hall,
      status: g.status,
      guestCount: g.guest_count,
      notes: g.notes ?? "",
      method: g.method,
      checkedInAt: g.checked_in_at,
    })),
    gallery: (media ?? []).map((m, i) => ({
      id: m.id,
      caption: "",
      colorFrom: PLACEHOLDER_TILE_COLORS[i % PLACEHOLDER_TILE_COLORS.length][0],
      colorTo: PLACEHOLDER_TILE_COLORS[i % PLACEHOLDER_TILE_COLORS.length][1],
    })),
    venues: event.venues ?? [],
    schedule: event.schedule ?? [],
  };
}

const PLACEHOLDER_TILE_COLORS: [string, string][] = [
  ["#7a4a56", "#5B2333"],
  ["#b99457", "#A9793C"],
  ["#6b7b64", "#4B6455"],
  ["#8a6a4a", "#6b3f1d"],
];

export async function getEventBySlugReal(slug: string): Promise<EventRecord | null> {
  if (!isConfigured()) return null;
  return fetchEvent("slug", slug);
}

export async function getEventByIdReal(id: string): Promise<EventRecord | null> {
  if (!isConfigured()) return null;
  return fetchEvent("id", id);
}

// Looks up a single guest by id — used to pre-fill the RSVP sheet when a
// guest arrives via a personalized link (?g=<guestId>) instead of the
// generic public link.
export async function getGuestById(guestId: string): Promise<Guest | null> {
  if (!isConfigured()) return null;
  const { data, error } = await supabase.from("guests").select("*").eq("id", guestId).maybeSingle();
  if (error || !data) return null;
  return {
    id: data.id,
    householdId: data.household_id,
    name: data.name,
    hall: data.hall,
    status: data.status,
    guestCount: data.guest_count,
    notes: data.notes ?? "",
    method: data.method,
    checkedInAt: data.checked_in_at,
  };
}

// Two paths, one function: if `guestId` is provided (the guest arrived via
// a personalized link), update that existing pre-loaded row instead of
// creating a new one — this is what makes the host's real guest list
// meaningful rather than every RSVP landing in an undifferentiated bucket.
// Falls back to the original "public link, no pre-loaded list" insert path
// when no guestId is given.
export async function submitRsvp(params: {
  eventId: string;
  guestId?: string;
  name: string;
  hall: "men" | "women" | null;
  guestCount: number;
  notes?: string;
}): Promise<{ ok: boolean; error?: string }> {
  if (!isConfigured()) return { ok: false, error: "Supabase not configured" };

  if (params.guestId) {
    const { error } = await supabase
      .from("guests")
      .update({
        status: "confirmed" as RsvpStatus,
        hall: params.hall,
        guest_count: params.guestCount,
        notes: params.notes ?? null,
        method: "link",
      })
      .eq("id", params.guestId);
    return error ? { ok: false, error: error.message } : { ok: true };
  }

  const { data: household, error: hErr } = await supabase
    .from("households")
    .select("id")
    .eq("event_id", params.eventId)
    .eq("name", "ضيوف الرابط العام")
    .maybeSingle();

  let householdId = household?.id;
  if (!householdId) {
    const { data: created, error: cErr } = await supabase
      .from("households")
      .insert({ event_id: params.eventId, name: "ضيوف الرابط العام", rsvp_mode: "family" })
      .select("id")
      .single();
    if (cErr) return { ok: false, error: cErr.message };
    householdId = created.id;
  } else if (hErr) {
    return { ok: false, error: hErr.message };
  }

  const { error } = await supabase.from("guests").insert({
    household_id: householdId,
    name: params.name,
    hall: params.hall,
    status: "confirmed" as RsvpStatus,
    guest_count: params.guestCount,
    notes: params.notes ?? null,
    method: "link",
  });

  return error ? { ok: false, error: error.message } : { ok: true };
}

export async function publishEvent(eventId: string): Promise<{ ok: boolean; error?: string }> {
  if (!isConfigured()) return { ok: false, error: "Supabase not configured" };
  const { error } = await supabase.from("events").update({ status: "published" }).eq("id", eventId);
  return error ? { ok: false, error: error.message } : { ok: true };
}

export async function checkInGuest(guestId: string): Promise<{ ok: boolean; error?: string }> {
  if (!isConfigured()) return { ok: false, error: "Supabase not configured" };
  const { error } = await supabase.from("guests").update({ checked_in_at: new Date().toISOString() }).eq("id", guestId);
  return error ? { ok: false, error: error.message } : { ok: true };
}

export async function sendReminder(eventId: string): Promise<{ ok: boolean; error?: string }> {
  // Actually sending a WhatsApp message belongs server-side (a Next.js
  // Route Handler calling the WhatsApp Business API with a service key),
  // never from the browser — this client function is a placeholder for
  // that call, e.g. `fetch("/api/events/" + eventId + "/remind", { method: "POST" })`.
  if (!isConfigured()) return { ok: false, error: "Supabase not configured" };
  return { ok: true };
}
