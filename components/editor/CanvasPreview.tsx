"use client";
import { EditorState, palettes, fonts } from "./editorData";

export default function CanvasPreview({ state }: { state: EditorState }) {
  const p = palettes[state.paletteIndex];
  const f = fonts[state.fontIndex];
  const isClassic = state.templateIndex === 1;
  const isMinimal = state.templateIndex === 2;

  return (
    <div className="w-[300px] h-[610px] bg-ink rounded-[34px] p-2.5 shadow-md">
      <div className="w-full h-full rounded-[26px] overflow-y-auto bg-parchment [scrollbar-width:none]">
        <div
          className={`relative min-h-[420px] flex flex-col p-6 text-parchment transition-[background] duration-500 ${
            isClassic ? "justify-center items-center text-center" : isMinimal ? "justify-start pt-16" : "justify-end"
          }`}
          style={{ background: `linear-gradient(180deg, ${p.bg} 0%, ${p.bg2} 100%)` }}
        >
          {isClassic && (
            <div className="absolute inset-[18px] border rounded" style={{ borderColor: p.accentDim, opacity: 0.6 }} />
          )}
          <div className="text-[9.5px] tracking-[2.5px] mb-1.5 opacity-85" style={{ color: p.accentDim }}>
            YOU&apos;RE INVITED
          </div>
          <div className="text-[26px] font-semibold leading-tight" style={{ fontFamily: f.family }}>
            {state.names}
          </div>
          <div className="text-[11.5px] mt-1.5" style={{ color: p.accentDim }}>
            {state.dateLabel} · الرياض
          </div>
          <div className="text-[10.5px] mt-2.5 max-w-[22ch] leading-relaxed opacity-90" style={{ color: p.accentDim }}>
            {state.note}
          </div>
        </div>

        <div className="flex justify-center gap-4 p-3 bg-parchment-dim border-b border-neutral-300">
          {[["١٨", "يوم"], ["٠٤", "ساعة"], ["٣٢", "دقيقة"]].map(([n, l]) => (
            <div key={l} className="text-center">
              <div className="font-display-ar text-sm font-semibold">{n}</div>
              <div className="text-[8.5px] text-neutral-700">{l}</div>
            </div>
          ))}
        </div>

        <div className="px-5 py-4">
          <h4 className="text-[11px] text-neutral-700 mb-2">قصتنا</h4>
          {state.stages.map((s, i) => (
            <div key={i} className="text-[10.5px] py-1.5 border-b border-neutral-300 last:border-b-0">
              <b className="block text-[11.5px]">{s.name}</b>
              {s.date}
            </div>
          ))}
        </div>

        <div className="mx-4 mb-3.5 p-2.5 bg-parchment-dim border border-dashed border-neutral-500 rounded-sm text-[10.5px] text-neutral-700 text-center">
          {state.rsvpMode === "family" ? "ردّ عائلي" : "ردّ فردي"} · {state.hallsEnabled ? "قاعات منفصلة" : "قاعة واحدة"}
        </div>
        <div
          className="mx-4 mb-5 p-3 rounded-sm text-center font-display-ar text-xs font-semibold transition-[background] duration-500"
          style={{ background: p.accent, color: "#FBF7F1" }}
        >
          الرد على الدعوة
        </div>
      </div>
    </div>
  );
}
