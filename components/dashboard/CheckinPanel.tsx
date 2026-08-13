"use client";
import { useState } from "react";
import { Guest } from "@/lib/types";
import { checkInGuest, isSupabaseConfigured } from "@/lib/data";

// Extracts a guest id from either a raw id or a full personalized invitation
// URL like https://.../i/nour-sultan?g=<guestId> — the shape actually
// encoded in the QR codes generated in the guest table (GuestQrModal).
function extractGuestId(scanned: string): string {
  try {
    const url = new URL(scanned);
    return url.searchParams.get("g") ?? scanned;
  } catch {
    return scanned.trim();
  }
}

export default function CheckinPanel({ guests, onToast }: { guests: Guest[]; onToast: (m: string) => void }) {
  const confirmedGuests = guests.filter((g) => g.status === "confirmed");
  const total = confirmedGuests.reduce((a, g) => a + Math.max(g.guestCount, 1), 0);
  const [checkedIn, setCheckedIn] = useState(0);
  const [checkedIds, setCheckedIds] = useState<Set<string>>(new Set());
  const [manualInput, setManualInput] = useState("");

  async function checkInSpecificGuest(guestId: string) {
    const guest = confirmedGuests.find((g) => g.id === guestId);
    if (!guest) {
      onToast("لم يتم العثور على ضيف بهذا الرابط/الرقم");
      return;
    }
    if (checkedIds.has(guestId)) {
      onToast(`${guest.name} مسجّل دخوله بالفعل`);
      return;
    }
    if (isSupabaseConfigured()) {
      const result = await checkInGuest(guestId);
      if (!result.ok) {
        onToast("تعذّر تسجيل الدخول — حاول مرة أخرى");
        return;
      }
    }
    setCheckedIds((s) => new Set(s).add(guestId));
    setCheckedIn((c) => c + Math.max(guest.guestCount, 1));
    onToast(`✓ تم تسجيل دخول ${guest.name}`);
  }

  function handleManualCheckin() {
    if (!manualInput.trim()) return;
    checkInSpecificGuest(extractGuestId(manualInput));
    setManualInput("");
  }

  // Demo fallback for when there's no real guest list to scan against yet.
  async function simulateNext() {
    const next = confirmedGuests.find((g) => !checkedIds.has(g.id));
    if (!next) {
      onToast("تم تسجيل دخول كل الحضور المؤكَّد");
      return;
    }
    await checkInSpecificGuest(next.id);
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

      {/* TODO: replace this manual field with a real camera scan (e.g.
          html5-qrcode) that calls checkInSpecificGuest with the scanned
          text automatically — the resolution logic below already handles
          both a raw guest id and a full QR URL, so only the camera input
          itself is stubbed here. */}
      <div className="w-full max-w-[280px] mb-3">
        <input
          value={manualInput}
          onChange={(e) => setManualInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleManualCheckin()}
          placeholder="الصق رابط QR الممسوح أو رقم الضيف"
          className="w-full px-3 py-2.5 rounded-sm border border-neutral-300 text-xs text-center focus:outline-none focus:border-bronze"
        />
      </div>
      <button onClick={handleManualCheckin} className="bg-bronze text-parchment text-[13px] font-semibold rounded-sm px-4 py-2.5 mb-2">
        تسجيل دخول هذا الضيف
      </button>
      <button onClick={simulateNext} className="text-[12px] text-neutral-700 underline">
        أو محاكاة مسح الضيف التالي في القائمة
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
