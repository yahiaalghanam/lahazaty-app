"use client";
import { useState } from "react";
import { initialEditorState, EditorState } from "./editorData";
import CanvasPreview from "./CanvasPreview";
import DesignPanel from "./panels/DesignPanel";
import ContentPanel from "./panels/ContentPanel";
import GuestsPanel from "./panels/GuestsPanel";
import { publishEvent, isSupabaseConfigured } from "@/lib/data";

type Step = "design" | "content" | "guests";

const STEPS: { key: Step; label: string }[] = [
  { key: "design", label: "التصميم" },
  { key: "content", label: "المحتوى" },
  { key: "guests", label: "الضيوف" },
];

export default function EditorApp({ eventId, eventTitle }: { eventId: string; eventTitle: string }) {
  const [step, setStep] = useState<Step>("design");
  const [state, setState] = useState<EditorState>(initialEditorState);
  const [toast, setToast] = useState<string | null>(null);
  const [publishing, setPublishing] = useState(false);

  function update(patch: Partial<EditorState>) {
    setState((s) => ({ ...s, ...patch }));
  }
  function showToast(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(null), 2200);
  }

  async function handlePublish() {
    if (!isSupabaseConfigured()) {
      showToast("✓ تم نشر الدعوة — الرابط جاهز للمشاركة (وضع تجريبي، بدون قاعدة بيانات)");
      return;
    }
    setPublishing(true);
    const result = await publishEvent(eventId);
    setPublishing(false);
    showToast(result.ok ? "✓ تم نشر الدعوة — الرابط جاهز للمشاركة" : "تعذّر النشر — حاول مرة أخرى");
  }

  return (
    <div className="grid md:grid-cols-[84px_1fr_300px] grid-rows-[56px_1fr] h-screen md:h-screen">
      <div className="col-span-full flex items-center justify-between px-5 h-14 border-b border-neutral-300 bg-parchment">
        <div className="text-sm font-semibold">
          {eventTitle} — <span className="text-neutral-700 font-normal">جاري التحرير</span>
        </div>
        <div className="flex gap-2">
          <button onClick={() => showToast("فتح معاينة كاملة الشاشة...")} className="px-3.5 py-2 rounded-sm border border-neutral-300 text-xs">
            معاينة
          </button>
          <button
            onClick={handlePublish}
            disabled={publishing}
            className="px-4 py-2 rounded-sm bg-bronze text-parchment text-xs font-semibold disabled:opacity-60"
          >
            {publishing ? "جارٍ النشر..." : "نشر"}
          </button>
        </div>
      </div>

      <div className="flex md:flex-col flex-row items-center justify-center md:justify-start gap-1.5 border-b md:border-b-0 md:border-s border-neutral-300 bg-parchment pt-0 md:pt-4.5 py-2">
        {STEPS.map((s) => (
          <button
            key={s.key}
            onClick={() => setStep(s.key)}
            className={`w-[60px] py-2.5 rounded-md text-center text-[10.5px] transition ${
              step === s.key ? "bg-bronze-dim font-semibold text-neutral-900" : "text-neutral-700"
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>

      <div className="bg-neutral-300 flex items-center justify-center overflow-auto p-6">
        <CanvasPreview state={state} />
      </div>

      <div className="border-t md:border-t-0 md:border-s border-neutral-300 bg-parchment overflow-y-auto p-4.5">
        {step === "design" && <DesignPanel state={state} update={update} />}
        {step === "content" && <ContentPanel state={state} update={update} />}
        {step === "guests" && <GuestsPanel state={state} update={update} />}
      </div>

      <div
        className={`fixed bottom-5 left-1/2 -translate-x-1/2 bg-ink text-parchment px-4.5 py-2.5 rounded-sm text-xs z-[60] transition-all ${
          toast ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5 pointer-events-none"
        }`}
      >
        {toast}
      </div>
    </div>
  );
}
