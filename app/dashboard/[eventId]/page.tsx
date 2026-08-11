import { notFound } from "next/navigation";
import { getEventById } from "@/lib/data";
import DashboardApp from "@/components/dashboard/DashboardApp";

export default async function DashboardPage({ params }: { params: { eventId: string } }) {
  const event = await getEventById(params.eventId);
  if (!event) notFound();
  return (
    <main className="min-h-screen bg-neutral-100">
      <DashboardApp event={event} />
    </main>
  );
}
