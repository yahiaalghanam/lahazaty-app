"use client";
import { useMemo, useState } from "react";
import { Guest, RsvpStatus } from "@/lib/types";
import GuestQrModal from "./GuestQrModal";

const statusLabel: Record<RsvpStatus, string> = { confirmed: "مؤكَّد", pending: "معلَّق", declined: "معتذر" };
const statusClass: Record<RsvpStatus, string> = {
  confirmed: "bg-sage-dim text-[#35482f]",
  pending: "bg-amber-dim text-[#7a5a1e]",
  declined: "bg-rust-dim text-[#7a352a]",
};
const hallLabel = { men: "رجال", women: "نساء" } as const;

export default function GuestTable({ guests, filter, eventSlug }: { guests: Guest[]; filter: RsvpStatus | null; eventSlug: string }) {
  const [query, setQuery] = useState("");
  const [qrGuest, setQrGuest] = useState<Guest | null>(null);

  const rows = useMemo(
    () =>
      guests.filter((g) => (!filter || g.status === filter) && (!query || g.name.includes(query))),
    [guests, filter, query]
  );

  function exportCsv() {
    const header = "الاسم,الحالة,القسم,+ضيوف,ملاحظات";
    const body = guests
      .map((g) => [g.name, statusLabel[g.status], g.hall ? hallLabel[g.hall] : "—", g.guestCount, g.notes].join(","))
      .join("\n");
    const blob = new Blob(["\ufeff" + header + "\n" + body], { type: "text/csv;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "guest-list.csv";
    a.click();
  }

  return (
    <div>
      <div className="flex gap-2.5 mb-3.5 flex-wrap">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="ابحث بالاسم أو الأسرة..."
          className="flex-1 min-w-[160px] px-3.5 py-2.5 rounded-sm border border-neutral-300 bg-parchment text-[13.5px] focus:outline-none focus:border-bronze"
        />
        <button onClick={exportCsv} className="px-3.5 py-2.5 rounded-sm border border-neutral-300 bg-parchment text-[13px]">
          تصدير ⭳
        </button>
      </div>

      <div className="bg-parchment border border-neutral-300 rounded-md overflow-hidden">
        <table className="w-full text-[13.5px] border-collapse">
          <thead className="hidden md:table-header-group">
            <tr>
              {["الضيف / الأسرة", "الحالة", "القسم", "+ضيوف", "ملاحظات", ""].map((h) => (
                <th key={h} className="text-right px-3.5 py-2.5 text-[11.5px] text-neutral-700 bg-parchment-dim border-b border-neutral-300">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 && (
              <tr>
                <td colSpan={6} className="text-center py-10 text-neutral-700 text-[13.5px]">
                  لا يوجد ضيوف مطابقين — جرّب كلمة بحث أخرى
                </td>
              </tr>
            )}
            {rows.map((g) => (
              <tr key={g.id} className="block md:table-row border-b border-neutral-300 last:border-b-0 px-3.5 md:px-0 py-3 md:py-0 hover:bg-parchment-dim">
                <td className="block md:table-cell px-0 md:px-3.5 py-0.5 md:py-2.5">
                  <div className="font-semibold">{g.name}</div>
                  <div className="text-[11.5px] text-neutral-700">{g.guestCount} من الحضور</div>
                </td>
                <td className="block md:table-cell px-0 md:px-3.5 py-1 md:py-2.5">
                  <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-[11.5px] font-semibold ${statusClass[g.status]}`}>
                    {statusLabel[g.status]}
                  </span>
                </td>
                <td className="block md:table-cell px-0 md:px-3.5 py-0.5 md:py-2.5 text-neutral-700 text-xs md:text-[13.5px]">
                  {g.hall ? hallLabel[g.hall] : "—"}
                </td>
                <td className="block md:table-cell px-0 md:px-3.5 py-0.5 md:py-2.5">{g.guestCount}</td>
                <td className="block md:table-cell px-0 md:px-3.5 py-0.5 md:py-2.5 text-neutral-700 text-xs md:text-[13.5px]">{g.notes}</td>
                <td className="block md:table-cell px-0 md:px-3.5 py-1 md:py-2.5">
                  <button onClick={() => setQrGuest(g)} className="text-xs text-bronze font-semibold border border-bronze-dim rounded-sm px-2.5 py-1.5">
                    رابط + QR
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {qrGuest && <GuestQrModal guest={qrGuest} eventSlug={eventSlug} onClose={() => setQrGuest(null)} />}
    </div>
  );
}
