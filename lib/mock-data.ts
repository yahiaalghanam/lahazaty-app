import { EventRecord } from "./types";

// Stand-in for a Supabase query (see lib/supabaseClient.ts) so the UI
// layer can be built and demoed before the database is wired up.
// Replace getEventBySlug()'s body with a real `supabase.from("events")...`
// call once the schema in /supabase/schema.sql is applied.

export const mockEvent: EventRecord = {
  id: "evt_1",
  slug: "nour-sultan",
  title: "زفاف نور و سلطان",
  type: "wedding",
  namesDisplay: "نور & سلطان",
  eventDate: "2026-11-20T21:00:00",
  city: "الرياض",
  genderSegregated: true,
  palette: { bg: "#5B2333", bg2: "#401726", accent: "#A9793C", accentDim: "#E4D3B8" },
  note: "يسعدنا حضوركم معنا في هذه الليلة",
  stages: [
    { id: "s1", name: "الملكة", date: "١٨ نوفمبر ٢٠٢٦", time: "٧:٠٠ م", locationName: "بيت العائلة", locationUrl: "#" },
    { id: "s2", name: "ليلة الحنّاء", date: "١٩ نوفمبر ٢٠٢٦", time: "٨:٣٠ م", locationName: "قاعة الياسمين", locationUrl: "#" },
    { id: "s3", name: "ليلة العرس", date: "٢٠ نوفمبر ٢٠٢٦", time: "٩:٠٠ م", locationName: "قاعة الماسة، الرياض", locationUrl: "#" },
  ],
  guests: [
    { id: "g1", householdId: "h1", name: "عائلة الرشيد", hall: "men", status: "confirmed", guestCount: 4, notes: "—", method: "link", checkedInAt: null },
    { id: "g2", householdId: "h2", name: "سارة أحمد", hall: "women", status: "confirmed", guestCount: 1, notes: "نباتية", method: "whatsapp", checkedInAt: null },
    { id: "g3", householdId: "h3", name: "عائلة القحطاني", hall: "men", status: "pending", guestCount: 3, notes: "—", method: null, checkedInAt: null },
    { id: "g4", householdId: "h4", name: "منى سالم", hall: "women", status: "confirmed", guestCount: 2, notes: "—", method: "link", checkedInAt: null },
    { id: "g5", householdId: "h5", name: "عائلة العتيبي", hall: "men", status: "declined", guestCount: 0, notes: "خارج المدينة", method: "link", checkedInAt: null },
    { id: "g6", householdId: "h6", name: "ريم فهد", hall: "women", status: "pending", guestCount: 1, notes: "—", method: null, checkedInAt: null },
    { id: "g7", householdId: "h7", name: "عائلة الدوسري", hall: "men", status: "confirmed", guestCount: 5, notes: "يحتاجون مواصلات", method: "whatsapp", checkedInAt: null },
  ],
};

export async function getEventBySlug(slug: string): Promise<EventRecord | null> {
  // TODO: replace with:
  // const { data } = await supabase.from("events").select("*, stages(*), guests(*)").eq("slug", slug).single();
  return slug === mockEvent.slug ? mockEvent : null;
}

export async function getEventById(id: string): Promise<EventRecord | null> {
  // TODO: replace with a real Supabase query by id, same shape as getEventBySlug.
  return id === mockEvent.id ? mockEvent : null;
}
