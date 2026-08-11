import { notFound } from "next/navigation";
import { getEventById } from "@/lib/data";
import EditorApp from "@/components/editor/EditorApp";

export default async function EditorPage({ params }: { params: { eventId: string } }) {
  const event = await getEventById(params.eventId);
  if (!event) notFound();
  return <EditorApp eventId={event.id} eventTitle={event.title} />;
}
