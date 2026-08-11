"use client";
import { useState } from "react";
import { Guest } from "@/lib/types";
import { checkInGuest, isSupabaseConfigured } from "@/lib/data";

export default function CheckinPanel({ guests, onToast }: { guests: Guest[]; onToast: (m: string) => void }) {
  const confirmedGuests = guests.filter((g) => g.status === "confirmed");
  const total = confirmedGuests.reduce((a, g) => a + Math.max(g.guestCount, 1), 0);
  const [checkedIn, setCheckedIn] = useState(0);

  async function scan() {
    // TODO: replace the click with a real camera scan (e.g. html5-qrcode)
    // that reads a guest id encoded in the QR, then pass it to checkInGuest.
    if (checkedIn >= total) {
      onToast("تم تسجيل دخول كل الحضور المؤكَّد");
      return;
    }
    const nextGuest = confirmedGuests[checkedIn];
    if (isSupabaseConfigured() && nextGuest) {
      const result = await checkInGuest(nextGuest.id);
      if (!result.ok) {
        onToast("تعذّر تسجيل الدخول — حاول مرة أخرى");
        return;
      }
    }
    setCheckedIn((c) => c + 1);
    onToast("✓ تم تسجيل دخول ضيف");
  }

  return (
    <div className="flex flex-col items-center text-center py-8 px-4 bg-parchment border border-neutral-300 rounded-md">
      <div className="w-[210px] h-[210px] rounded-lg bg-ink relative overflow-hidden mb-5">
        <div className="absolute inset-6 border-2 border-bronze rounded-xl" />
        <div className="absolute left-6 right-6 h-0.5 bg-bronze shadow-[0_0_8px_theme(colors.bronze.DEFAULT)] animate-[scan_2.2s_ease-in-out_infinite]" />
      </div>
      <div className="font-display-ar text-3xl font-semibold">
        {checkedIn.toLocaleString("ar-EG")} / {total.toLocaleString("ar-EG")}
      </div>
      <div className="text-[12.5px] text-neutral-700 mt-1 mb-5">تم تسجيل الدخول</div>
      <button onClick={scan} className="bg-bronze text-parchment text-[13px] font-semibold rounded-sm px-4 py-2.5">
        محاكاة مسح ضيف ✓
      </button>
      <style jsx>{`
        @keyframes scan {
          0%, 100% { top: 24px; }
          50% { top: 186px; }
        }
      `}</style>
    </div>
  );
}
