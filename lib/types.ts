// Mirrors the data model in Section 3 of the Technical Plan doc.

export type RsvpStatus = "pending" | "confirmed" | "declined";
export type Hall = "men" | "women" | null;

export interface EventStage {
  id: string;
  name: string;
  date: string;
  time: string;
  locationName: string;
  locationUrl: string;
}

export interface Guest {
  id: string;
  householdId: string;
  name: string;
  hall: Hall;
  status: RsvpStatus;
  guestCount: number;
  notes: string;
  method: "link" | "whatsapp" | null;
  checkedInAt: string | null;
}

export interface EventRecord {
  id: string;
  slug: string;
  title: string;
  type: "wedding" | "birthday" | "corporate" | "graduation" | "other";
  namesDisplay: string;
  eventDate: string; // ISO
  city: string;
  genderSegregated: boolean;
  palette: { bg: string; bg2: string; accent: string; accentDim: string };
  note: string;
  stages: EventStage[];
  guests: Guest[];
}
