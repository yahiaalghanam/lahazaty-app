import { Venue } from "@/lib/types";

export default function Location({ venues, genderSegregated }: { venues: Venue[]; genderSegregated: boolean }) {
  if (!venues.length) return null;
  return (
    <section className="px-7 py-10">
      <div className="text-xs tracking-[2px] text-bronze uppercase mb-2">الموعد والمكان</div>
      <h2 className="text-2xl font-display-ar mb-1">وين نلقاكم</h2>
      {genderSegregated && (
        <p className="text-sm text-neutral-700 mb-5">القاعات مفصولة — الرجاء اختيار القسم المناسب عند الردّ</p>
      )}

      <div className="flex flex-col gap-2.5 mb-4">
        {venues.map((v) => (
          <div key={v.hallLabel} className="flex items-center justify-between p-3.5 bg-parchment-dim rounded-md border border-neutral-300">
            <div>
              <div className="text-sm font-semibold">{v.hallLabel}</div>
              <div className="text-xs text-neutral-700 mt-0.5">{v.name}</div>
            </div>
            <a
              href={v.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-bronze font-semibold shrink-0"
            >
              الاتجاهات ←
            </a>
          </div>
        ))}
      </div>

      {/* Static styled placeholder — a live embed needs a Maps API key,
          not appropriate to hardcode into a public repo. The "Get
          Directions" links above are the real, working navigation path
          for the MVP; swap this box for an <iframe> embed once billing
          is set up on a Maps API key. */}
      <div className="h-[150px] rounded-md border border-neutral-300 bg-parchment-dim flex items-center justify-center gap-1.5 text-neutral-700 text-xs">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-4 h-4">
          <path d="M12 21s7-6.6 7-12a7 7 0 10-14 0c0 5.4 7 12 7 12z" />
          <circle cx="12" cy="9" r="2.5" />
        </svg>
        معاينة الخريطة
      </div>
    </section>
  );
}
