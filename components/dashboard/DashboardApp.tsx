"use client";
import { useState } from "react";
import { EventRecord, RsvpStatus } from "@/lib/types";
import StatCards from "./StatCards";
import ActionCard from "./ActionCard";
import GuestTable from "./GuestTable";
import AnalyticsPanel from "./AnalyticsPanel";
import CheckinPanel from "./CheckinPanel";
import Toast from "./Toast";
import { sendReminder, isSupabaseConfigured } from "@/lib/data";

type Tab = "guests" | "analytics" | "checkin";

export default function DashboardApp({ event }: { event: EventRecord }) {
  const [tab, setTab] = useState<Tab>("guests");
  const [filter, setFilter] = useState<RsvpStatus | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  function showToast(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(null), 2400);
  }

  const pendingCount = event.guests.filter((g) => g.status === "pending").length;
  const daysLeft = Math.max(0, Math.ceil((new Date(event.eventDate).getTime() - Date.now()) / 86400000));

  return (
    <div className="max-w-[980px] mx-auto p-5 pb-16">
      <div className="flex items-center justify-between mb-5.5">
        <div className="flex items-center gap-3">
          <div className="w-8.5 h-8.5 rounded-full bg-parchment border border-neutral-300 flex items-center justify-center">←</div>
          <div>
            <h1 className="font-display-ar text-lg">{event.title}</h1>
            <div className="text-xs text-neutral-700 mt-0.5">
              {new Date(event.eventDate).toLocaleDateString("ar-SA-u-ca-gregory", { day: "numeric", month: "long", year: "numeric" })} —{" "}
              {daysLeft.toLocaleString("ar-EG")} يومًا متبقية
            </div>
          </div>
        </div>
        <div className="w-8.5 h-8.5 rounded-full bg-plum text-parchment flex items-center justify-center text-xs font-semibold font-display-ar">
          ر ع
        </div>
      </div>

      <StatCards guests={event.guests} active={filter} onSelect={setFilter} />
      <ActionCard
        pendingCount={pendingCount}
        onRemind={async () => {
          if (isSupabaseConfigured()) await sendReminder(event.id);
          showToast(`تم إرسال التذكير إلى ${pendingCount.toLocaleString("ar-EG")} ضيفًا معلَّقًا`);
        }}
      />

      <div className="flex gap-0.5 border-b border-neutral-300 mb-4.5">
        {([
          ["guests", "الضيوف"],
          ["analytics", "التحليلات"],
          ["checkin", "تسجيل الدخول"],
        ] as [Tab, string][]).map(([key, label]) => (
          <button
            key={key}
            onClick={() => setTab(key)}
            className={`pb-2.5 pt-2.5 me-5.5 text-sm border-b-2 transition ${
              tab === key ? "text-ink font-semibold border-bronze" : "text-neutral-700 border-transparent"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {tab === "guests" && <GuestTable guests={event.guests} filter={filter} eventSlug={event.slug} />}
      {tab === "analytics" && <AnalyticsPanel guests={event.guests} />}
      {tab === "checkin" && <CheckinPanel guests={event.guests} onToast={showToast} />}

      <Toast message={toast} />
    </div>
  );
}
