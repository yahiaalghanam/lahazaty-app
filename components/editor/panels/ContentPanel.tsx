"use client";
import { EditorState } from "../editorData";

export default function ContentPanel({ state, update }: { state: EditorState; update: (patch: Partial<EditorState>) => void }) {
  function updateStage(i: number, field: "name" | "date", value: string) {
    const stages = [...state.stages];
    stages[i] = { ...stages[i], [field]: value };
    update({ stages });
  }
  function removeStage(i: number) {
    update({ stages: state.stages.filter((_, idx) => idx !== i) });
  }
  function addStage() {
    update({ stages: [...state.stages, { name: "مرحلة جديدة", date: "—" }] });
  }

  return (
    <div>
      <h2 className="text-[15px] font-display-ar mb-1">المحتوى</h2>
      <p className="text-[11.5px] text-neutral-700 mb-4.5">تفاصيل الدعوة وقصتكم</p>

      <label className="block mb-3.5">
        <span className="block text-[11.5px] text-neutral-700 mb-1">أسماء العروسين</span>
        <input
          value={state.names}
          onChange={(e) => update({ names: e.target.value || "الاسم والاسم" })}
          className="w-full px-2.5 py-2 rounded-sm border border-neutral-300 text-[13px] focus:outline-none focus:border-bronze"
        />
      </label>

      <label className="block mb-3.5">
        <span className="block text-[11.5px] text-neutral-700 mb-1">التاريخ (نص عرض)</span>
        <input
          value={state.dateLabel}
          onChange={(e) => update({ dateLabel: e.target.value })}
          className="w-full px-2.5 py-2 rounded-sm border border-neutral-300 text-[13px] focus:outline-none focus:border-bronze"
        />
      </label>

      <label className="block mb-4.5">
        <span className="block text-[11.5px] text-neutral-700 mb-1">كلمة الدعوة</span>
        <textarea
          value={state.note}
          onChange={(e) => update({ note: e.target.value })}
          className="w-full min-h-[56px] px-2.5 py-2 rounded-sm border border-neutral-300 text-[13px] resize-none focus:outline-none focus:border-bronze"
        />
      </label>

      <div className="text-[11.5px] text-neutral-700 font-semibold mb-2">مراحل القصة</div>
      {state.stages.map((s, i) => (
        <div key={i} className="flex gap-1.5 mb-2 items-center">
          <input
            value={s.name}
            onChange={(e) => updateStage(i, "name", e.target.value)}
            placeholder="اسم المرحلة"
            className="flex-1 px-2.5 py-2 rounded-sm border border-neutral-300 text-xs"
          />
          <input
            value={s.date}
            onChange={(e) => updateStage(i, "date", e.target.value)}
            placeholder="التاريخ"
            className="w-20 px-2.5 py-2 rounded-sm border border-neutral-300 text-xs"
          />
          <button onClick={() => removeStage(i)} className="w-7 h-7 shrink-0 rounded-sm border border-neutral-300 bg-parchment">
            ✕
          </button>
        </div>
      ))}
      <button onClick={addStage} className="w-full py-2.5 rounded-sm border border-dashed border-neutral-500 text-xs text-neutral-700">
        + إضافة مرحلة
      </button>
    </div>
  );
}
