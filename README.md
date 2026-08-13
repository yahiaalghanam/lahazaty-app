# Lahazaty — app scaffold

Real Next.js/TypeScript/Tailwind starting point for the product described in the
strategy, UX package, and technical plan docs.

## What's built

- Design tokens wired into `tailwind.config.ts` — kept in sync with Section 15
  of the UX package.
- **Guest-facing invitation page** (`/i/[slug]`): hero, live countdown, story
  timeline, and the RSVP sheet with family-unit / gender-segregated-hall logic.
  Server-rendered with real Open Graph metadata for WhatsApp link previews.
- **Dashboard** (`/dashboard/[eventId]`): clickable/filterable stat cards,
  dismissible reminder action card, searchable + CSV-exportable guest table
  (responsive: table on desktop, stacked cards on mobile), an animated
  analytics tab, and a check-in tab with a scan simulator.
- **Editor** (`/editor/[eventId]`): the 3-panel layout from the UX wireframes
  — steps rail, live canvas preview, contextual property panel — for the
  Design / Content / Guests & RSVP steps. Every control updates the preview
  instantly, matching the "no transition delay" rule in the motion spec.
- `lib/types.ts` and `supabase/schema.sql` — the full data model from the
  Technical Plan doc, ready to apply to a real Supabase project.
- `lib/mock-data.ts` stands in for the database — swap `getEventBySlug` /
  `getEventById`'s bodies for real Supabase queries once `schema.sql` is applied.

Every page was verified with a real `npm run build` before being handed over —
this compiles and type-checks cleanly, it isn't just visually similar code.

## Running it

```bash
npm install
cp .env.local.example .env.local   # fill in real Supabase keys once you have a project
npm run dev
```

Open `http://localhost:3000` — links to all three screens are on the home page.

## Data layer — how the mock/real switch works

`lib/data.ts` is the single entry point every page and component imports
from. It checks whether `NEXT_PUBLIC_SUPABASE_URL` / `NEXT_PUBLIC_SUPABASE_ANON_KEY`
are set in the environment:

- **Not set (out of the box):** falls back to `lib/mock-data.ts` — the app
  runs fully, including the RSVP submit and Publish buttons, just without
  persisting anything.
- **Set (once you've created a Supabase project):** automatically switches
  to the real queries and mutations in `lib/queries.ts` — no code changes
  needed anywhere else, just filling in `.env.local`.

`lib/queries.ts` already implements real reads (`getEventBySlugReal`,
`getEventByIdReal`) and real writes (`submitRsvp`, `publishEvent`,
`checkInGuest`, `sendReminder`) against the schema in `supabase/schema.sql`.


## Personalized guest links + QR check-in (new)

The public `/i/[slug]` link is still the fallback for open RSVPs, but the
dashboard's guest table now has a **"رابط + QR"** button per guest that
generates a real, personalized link (`/i/[slug]?g=<guestId>`) with a real
QR code (via the `qrcode` package). Opening that link:

- pre-fills the RSVP sheet from that guest's existing record instead of
  starting blank
- on submit, **updates** that specific guest row instead of inserting a
  new one into the generic "public link" bucket

The check-in panel accepts that same QR content (pasted manually for now —
see the `// TODO` in `CheckinPanel.tsx` for wiring a real camera scanner)
and checks in that exact guest, decrementing the real confirmed headcount.

This is what makes a pre-loaded guest list (the actual Reem/wedding-family
use case from the personas doc) meaningful, rather than every RSVP landing
in one undifferentiated bucket.

## Next steps (in order)

1. Create a Supabase project, run `supabase/schema.sql` against it, fill in
   `.env.local` — the app switches from mock to real data automatically.
2. `submitRsvp` currently inserts every public-link RSVP into a shared
   "ضيوف الرابط العام" household rather than matching a pre-listed guest —
   see the comment above that function in `lib/queries.ts` for the
   personalized-link-token extension this sets up for.
3. `sendReminder` is a placeholder — actually sending WhatsApp messages
   needs a server-side Route Handler calling the WhatsApp Business API with
   a service key, never called from the browser with a public key. The
   comment in `lib/queries.ts` shows the shape of that call.
4. Swap the check-in panel's simulate button for a real camera scanner
   (e.g. `html5-qrcode`) that reads a guest id and calls `checkInGuest` —
   the mutation itself is already real, only the QR reading is stubbed.
5. Start the WhatsApp Business API approval process if it hasn't been
   started already — see risk #5 in the Technical Plan doc; it's the one
   dependency worth starting before anything else in this list.
