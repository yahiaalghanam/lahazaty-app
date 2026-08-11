import { EventStage } from "@/lib/types";

export default function StoryTimeline({ stages }: { stages: EventStage[] }) {
  return (
    <section className="px-7 py-12">
      <div className="text-xs tracking-[2px] text-bronze uppercase mb-2">قصتنا</div>
      <h2 className="text-2xl font-display-ar mb-1">ثلاث لحظات، احتفال واحد</h2>
      <p className="text-sm text-neutral-700 mb-6">تفاصيل كل مرحلة من مراحل الفرح</p>
      <div className="relative ps-6">
        <div className="absolute start-1.5 top-1.5 bottom-1.5 w-px bg-neutral-300" />
        {stages.map((s) => (
          <div key={s.id} className="relative pb-6 last:pb-0">
            <div className="absolute -start-6 top-1 w-2.5 h-2.5 rounded-full bg-bronze ring-2 ring-parchment shadow-[0_0_0_1.5px_theme(colors.bronze.DEFAULT)]" />
            <h3 className="font-display-ar text-base mb-0.5">{s.name}</h3>
            <p className="text-[13.5px] text-neutral-700">
              {s.date} — {s.time} — {s.locationName}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
