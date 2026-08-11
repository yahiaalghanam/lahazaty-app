"use client";
import { useEffect, useState } from "react";

function toArabicNum(n: number) {
  return n.toLocaleString("ar-EG", { minimumIntegerDigits: 2 });
}

export default function Countdown({ targetIso }: { targetIso: string }) {
  const [t, setT] = useState({ d: 0, h: 0, m: 0, s: 0 });

  useEffect(() => {
    const target = new Date(targetIso).getTime();
    const tick = () => {
      const diff = Math.max(0, target - Date.now());
      setT({
        d: Math.floor(diff / 86400000),
        h: Math.floor((diff % 86400000) / 3600000),
        m: Math.floor((diff % 3600000) / 60000),
        s: Math.floor((diff % 60000) / 1000),
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [targetIso]);

  const units: [string, number][] = [["يوم", t.d], ["ساعة", t.h], ["دقيقة", t.m], ["ثانية", t.s]];

  return (
    <div className="flex justify-center gap-6 py-4 bg-parchment-dim border-b border-neutral-300">
      {units.map(([label, val]) => (
        <div key={label} className="text-center">
          <div className="font-display-ar text-xl font-semibold tabular-nums">{toArabicNum(val)}</div>
          <div className="text-[11px] text-neutral-700 mt-0.5">{label}</div>
        </div>
      ))}
    </div>
  );
}
