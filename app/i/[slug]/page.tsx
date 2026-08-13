import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getEventBySlug } from "@/lib/data";
import Hero from "@/components/invitation/Hero";
import Countdown from "@/components/invitation/Countdown";
import StoryTimeline from "@/components/invitation/StoryTimeline";
import Gallery from "@/components/invitation/Gallery";
import Location from "@/components/invitation/Location";
import Schedule from "@/components/invitation/Schedule";
import RsvpSheet from "@/components/invitation/RsvpSheet";

// This is the one piece the Technical Plan doc flags as a release gate,
// not an assumption: WhatsApp reads these Open Graph tags to render the
// preview card guests see before they even tap the link. Test it on a
// real phone with a real WhatsApp install before shipping, since Meta's
// OG caching behavior doesn't always match what you see in a browser.
export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const event = await getEventBySlug(params.slug);
  if (!event) return {};
  return {
    title: `${event.namesDisplay} — دعوة`,
    description: event.note,
    openGraph: {
      title: event.title,
      description: event.note,
      type: "website",
      locale: "ar_SA",
      // TODO: point at a generated per-event share image once the media
      // pipeline exists — a static brand image is an acceptable fallback
      // for the MVP, an empty/broken image is not.
    },
  };
}

export default async function InvitationPage({ params }: { params: { slug: string } }) {
  const event = await getEventBySlug(params.slug);
  if (!event) notFound();

  return (
    <main className="max-w-[640px] mx-auto bg-parchment min-h-screen relative shadow-lg overflow-hidden">
      <Hero event={event} />
      <Countdown targetIso={event.eventDate} />
      <StoryTimeline stages={event.stages} />
      <Gallery items={event.gallery} />
      <Location venues={event.venues} genderSegregated={event.genderSegregated} />
      <Schedule items={event.schedule} />

      <footer className="px-7 pt-10 pb-32 text-center">
        <p className="text-[15px] leading-relaxed text-neutral-900 max-w-[30ch] mx-auto mb-1">
          حضوركم يكمّل فرحتنا، ونتشرف بمشاركتكم هذه اللحظة معنا
        </p>
        <p className="font-display-ar text-[17px] mb-5">{event.namesDisplay}</p>
        <div className="text-[11px] text-neutral-500 font-body-en">
          Made with <span className="font-display-ar text-neutral-700">لحظاتي</span>
        </div>
      </footer>

      <RsvpSheet event={event} />
    </main>
  );
}
