"use client";
import { useState } from "react";

export default function ActionCard({
  pendingCount,
  onRemind,
}: {
  pendingCount: number;
  onRemind: () => void | Promise<void>;
}) {
  const [dismissed, setDismissed] = useState(false);
  const [sending, setSending] = useState(false);
  if (dismissed || pendingCount === 0) return null;

  async function handleRemind() {
    setSending(true);
    await onRemind();
    setSending(false);
    setDismissed(true);
  }

  return (
    <div className="flex items-center justify-between gap-3 bg-bronze-dim rounded-md px-4 py-3.5 mb-5">
      <div className="text-[13.5px] text-neutral-900">
        <strong>{pendingCount.toLocaleString("ar-EG")}</strong> ضيوف لم يردّوا بعد — هل تريد إرسال تذكير؟
      </div>
      <div className="flex gap-2 shrink-0">
        <button onClick={handleRemind} disabled={sending} className="bg-bronze text-parchment text-xs font-semibold rounded-sm px-3 py-2 disabled:opacity-60">
          {sending ? "جارٍ الإرسال..." : "إرسال تذكير"}
        </button>
        <button onClick={() => setDismissed(true)} className="text-xs text-neutral-700 px-2">
          تجاهل
        </button>
      </div>
    </div>
  );
}
