import { EventRecord } from "@/lib/types";

export default function Hero({ event }: { event: EventRecord }) {
  const date = new Date(event.eventDate);
  const formatted = date.toLocaleDateString("ar-SA-u-ca-gregory", { day: "numeric", month: "long", year: "numeric" });

  return (
    <header
      className="relative min-h-[100svh] flex flex-col justify-end p-8 pb-11 text-parchment isolate"
      style={{ background: `linear-gradient(180deg, ${event.palette.bg} 0%, ${event.palette.bg2} 100%)` }}
    >
      {/* geometric lattice motif — matches the brand mark's star pattern */}
      <div
        className="absolute inset-0 -z-10 opacity-50"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120' viewBox='0 0 120 120'%3E%3Cg fill='none' stroke='%23A9793C' stroke-width='0.6' opacity='0.55'%3E%3Cpath d='M60 0 L120 60 L60 120 L0 60 Z'/%3E%3Cpath d='M60 20 L100 60 L60 100 L20 60 Z'/%3E%3Ccircle cx='60' cy='60' r='6'/%3E%3C/g%3E%3C/svg%3E\")",
          backgroundSize: "130px 130px",
        }}
      />
      <div className="absolute top-16 inset-x-0 text-center opacity-85">
        <div className="font-body-en text-xs tracking-[3px] text-bronze-dim uppercase">You&apos;re Invited</div>
      </div>
      <h1 className="font-display-ar text-4xl font-semibold leading-tight mb-2">{event.namesDisplay}</h1>
      <p className="text-sm text-bronze-dim">
        {formatted} <span className="opacity-60 mx-2">·</span> {event.city}
      </p>
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-bronze-dim text-[11px] tracking-wide animate-bounce">
        <span className="font-body-en">SCROLL</span>
        <span>↓</span>
      </div>
    </header>
  );
}
