"use client";
import { useEffect, useState } from "react";
import { Guest } from "@/lib/types";

export default function AnalyticsPanel({ guests }: { guests: Guest[] }) {
  const [animate, setAnimate] = useState(false);
  useEffect(() => {
    const id = setTimeout(() => setAnimate(true), 60);
    return () => clearTimeout(id);
  }, []);

  const confirmedShare = (guests.filter((g) => g.status === "confirmed").length / guests.length) * 100;
  const weeklyTrend = [8, 22, 41, 63, confirmedShare];

  const men = guests.filter((g) => g.hall === "men" && g.status !== "declined").reduce((a, g) => a + Math.max(g.guestCount, 1), 0);
  const women = guests.filter((g) => g.hall === "women" && g.status !== "declined").reduce((a, g) => a + Math.max(g.guestCount, 1), 0);
  const total = men + women || 1;
  const linkMethod = guests.filter((g) => g.method === "link").length;

  return (
    <div className="grid md:grid-cols-2 gap-3.5">
      <div className="bg-parchment border border-neutral-300 rounded-md p-4.5">
        <h3 className="text-[13.5px] text-neutral-900 mb-3.5">معدّل الردّ عبر الوقت</h3>
        <div className="flex items-end gap-1.5 h-[110px]">
          {weeklyTrend.map((v, i) => (
            <div
              key={i}
              className={`flex-1 rounded-t transition-[height] duration-1000 ease-out ${i === weeklyTrend.length - 1 ? "bg-bronze" : "bg-bronze-dim"}`}
              style={{ height: animate ? `${Math.max(6, v)}%` : "0%", transitionDelay: `${i * 90}ms` }}
            />
          ))}
        </div>
        <div className="flex gap-1.5 mt-1.5">
          {["أسبوع ٤", "أسبوع ٣", "أسبوع ٢", "أسبوع ١", "اليوم"].map((l) => (
            <span key={l} className="flex-1 text-center text-[10px] text-neutral-700">
              {l}
            </span>
          ))}
        </div>
      </div>

      <div className="bg-parchment border border-neutral-300 rounded-md p-4.5">
        <h3 className="text-[13.5px] text-neutral-900 mb-3.5">التوزيع حسب القسم</h3>
        {[
          { label: "قسم الرجال", val: men, max: total, color: "bg-plum" },
          { label: "قسم النساء", val: women, max: total, color: "bg-plum" },
          { label: "طريقة الردّ", val: linkMethod, max: guests.length, color: "bg-bronze" },
        ].map((row) => (
          <div key={row.label} className="flex items-center gap-2.5 mb-2.5">
            <div className="text-xs w-20 shrink-0">{row.label}</div>
            <div className="flex-1 h-2 bg-neutral-100 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full ${row.color} transition-[width] duration-1000 ease-out`}
                style={{ width: animate ? `${(row.val / row.max) * 100}%` : "0%" }}
              />
            </div>
            <div className="text-xs text-neutral-700 w-6 text-left">{row.val.toLocaleString("ar-EG")}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
