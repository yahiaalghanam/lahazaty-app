import { MediaItem } from "@/lib/types";

// Elegant color-tile placeholders rather than stock photography — avoids
// any copyright/identifiable-person issue while a real media pipeline
// (upload -> Supabase Storage -> media table) isn't wired up yet. Once
// media.url exists, swap the gradient div for a real <Image src={m.url}>.
export default function Gallery({ items }: { items: MediaItem[] }) {
  if (!items.length) return null;
  return (
    <section className="px-7 pb-2">
      <div className="grid grid-cols-2 gap-2">
        {items.map((m) => (
          <div
            key={m.id}
            className="aspect-square rounded-md overflow-hidden relative flex items-end p-2.5 text-parchment text-[11px] tracking-wide"
            style={{ background: `linear-gradient(135deg, ${m.colorFrom}, ${m.colorTo})` }}
          >
            <span className="relative z-10 opacity-90">{m.caption}</span>
            <div className="absolute inset-0 bg-gradient-to-t from-ink/55 to-transparent" />
          </div>
        ))}
      </div>
    </section>
  );
}
