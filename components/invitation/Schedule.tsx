import { ScheduleItem } from "@/lib/types";

export default function Schedule({ items }: { items: ScheduleItem[] }) {
  if (!items.length) return null;
  return (
    <section className="px-7 py-10">
      <div className="text-xs tracking-[2px] text-bronze uppercase mb-2">البرنامج</div>
      <h2 className="text-2xl font-display-ar mb-6">جدول ليلة العرس</h2>
      <div className="flex flex-col">
        {items.map((s, i) => (
          <div key={i} className="flex gap-4 py-3 border-b border-neutral-300 last:border-b-0">
            <div className="font-display-ar text-[13px] text-bronze font-semibold min-w-[58px]">{s.time}</div>
            <div className="text-sm">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
