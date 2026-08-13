"use client";
import { useEffect, useState } from "react";
import QRCode from "qrcode";
import { Guest } from "@/lib/types";

export default function GuestQrModal({ guest, eventSlug, onClose }: { guest: Guest; eventSlug: string; onClose: () => void }) {
  const [dataUrl, setDataUrl] = useState<string | null>(null);

  const link =
    typeof window !== "undefined"
      ? `${window.location.origin}/i/${eventSlug}?g=${guest.id}`
      : `/i/${eventSlug}?g=${guest.id}`;

  useEffect(() => {
    QRCode.toDataURL(link, { margin: 1, width: 240, color: { dark: "#211A16", light: "#FBF7F1" } }).then(setDataUrl);
  }, [link]);

  return (
    <div className="fixed inset-0 z-50 bg-ink/50 flex items-center justify-center p-5" onClick={onClose}>
      <div className="bg-parchment rounded-lg p-6 max-w-[320px] w-full text-center" onClick={(e) => e.stopPropagation()}>
        <h3 className="font-display-ar text-base mb-1">{guest.name}</h3>
        <p className="text-xs text-neutral-700 mb-4">رابط شخصي مُعبَّأ مسبقًا لهذا الضيف — يُستخدَم للردّ على الدعوة وتسجيل الدخول يوم الفعالية</p>
        <div className="bg-parchment-dim rounded-md p-4 mb-4 flex items-center justify-center min-h-[240px]">
          {dataUrl ? <img src={dataUrl} alt="QR" width={200} height={200} /> : <span className="text-xs text-neutral-700">جارٍ التوليد...</span>}
        </div>
        <div className="flex gap-2">
          <a
            href={dataUrl ?? "#"}
            download={`qr-${guest.name}.png`}
            className="flex-1 py-2.5 rounded-sm border border-neutral-300 text-xs"
          >
            تنزيل
          </a>
          <button onClick={onClose} className="flex-1 py-2.5 rounded-sm bg-bronze text-parchment text-xs font-semibold">
            إغلاق
          </button>
        </div>
      </div>
    </div>
  );
}
