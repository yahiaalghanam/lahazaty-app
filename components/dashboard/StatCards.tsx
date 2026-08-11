"use client";
import { Guest, RsvpStatus } from "@/lib/types";

const CONFIG: Record<RsvpStatus, { label: string; dot: string; text: string }> = {
  confirmed: { label: "مؤكَّد", dot: "bg-sage", text: "text-sage" },
  pending: { label: "معلَّق", dot: "bg-amber", text: "text-amber" },
  declined: { label: "معتذر", dot: "bg-rust", text: "text-rust" },
};

export default function StatCards({
  guests,
  active,
  onSelect,
}: {
  guests: Guest[];
  active: RsvpStatus | null;
  onSelect: (s: RsvpStatus | null) => void;
}) {
  const counts = (["confirmed", "pending", "declined"] as RsvpStatus[]).map((s) => ({
    status: s,
    n: guests.filter((g) => g.status === s).length,
  }));

  return (
    <div className="grid grid-cols-3 gap-2.5 mb-3.5">
      {counts.map(({ status, n }) => {
        const cfg = CONFIG[status];
        const isActive = active === status;
        return (
          <button
            key={status}
            onClick={() => onSelect(isActive ? null : status)}
            className={`text-right bg-parchment border rounded-md px-4 py-3.5 transition ${
              isActive ? "border-bronze shadow-md" : "border-neutral-300"
            }`}
          >
            <div className={`font-display-ar text-2xl font-semibold ${cfg.text}`}>{n.toLocaleString("ar-EG")}</div>
            <div className="text-xs text-neutral-700 mt-0.5 flex items-center gap-1.5">
              <span className={`w-1.5 h-1.5 rounded-full ${cfg.dot}`} />
              {cfg.label}
            </div>
          </button>
        );
      })}
    </div>
  );
}
