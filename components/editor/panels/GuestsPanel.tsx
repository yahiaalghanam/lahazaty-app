"use client";
import { EditorState } from "../editorData";

export default function GuestsPanel({ state, update }: { state: EditorState; update: (patch: Partial<EditorState>) => void }) {
  return (
    <div>
      <h2 className="text-[15px] font-display-ar mb-1">الضيوف والردود</h2>
      <p className="text-[11.5px] text-neutral-700 mb-4.5">إعداد نموذج الردّ على الدعوة</p>

      <div className="mb-5.5">
        <div className="text-[11.5px] text-neutral-700 font-semibold mb-2">نوع الردّ</div>
        <div className="flex bg-parchment-dim rounded-sm p-0.5">
          {(["individual", "family"] as const).map((m) => (
            <button
              key={m}
              onClick={() => update({ rsvpMode: m })}
              className={`flex-1 py-2.5 text-[12.5px] rounded-md ${
                state.rsvpMode === m ? "bg-parchment font-semibold shadow-sm" : "text-neutral-700"
              }`}
            >
              {m === "individual" ? "فردي" : "عائلي"}
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between py-1.5 mb-5.5">
        <div>
          <div className="text-[12.5px]">فصل القاعات حسب الجنس</div>
          <div className="text-[10.5px] text-neutral-700">قاعة رجال وقاعة نساء منفصلتين</div>
        </div>
        <button
          onClick={() => update({ hallsEnabled: !state.hallsEnabled })}
          className={`w-10 h-[23px] rounded-full relative shrink-0 transition-colors ${state.hallsEnabled ? "bg-bronze" : "bg-neutral-300"}`}
        >
          <span
            className={`absolute w-[18px] h-[18px] rounded-full bg-parchment top-[2.5px] shadow-sm transition-all ${
              state.hallsEnabled ? "right-[19px]" : "right-[2.5px]"
            }`}
          />
        </button>
      </div>

      <div>
        <div className="text-[11.5px] text-neutral-700 font-semibold mb-2">الحد الأقصى للضيوف الإضافيين</div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => update({ maxGuests: Math.max(1, state.maxGuests - 1) })}
            className="w-7 h-7 rounded-full border border-neutral-300"
          >
            −
          </button>
          <span className="font-display-ar font-semibold w-4 text-center">{state.maxGuests}</span>
          <button
            onClick={() => update({ maxGuests: Math.min(10, state.maxGuests + 1) })}
            className="w-7 h-7 rounded-full border border-neutral-300"
          >
            +
          </button>
        </div>
      </div>
    </div>
  );
}
