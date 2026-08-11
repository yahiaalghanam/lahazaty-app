"use client";
import { EditorState, palettes, fonts, templates } from "../editorData";

export default function DesignPanel({ state, update }: { state: EditorState; update: (patch: Partial<EditorState>) => void }) {
  return (
    <div>
      <h2 className="text-[15px] font-display-ar mb-1">التصميم</h2>
      <p className="text-[11.5px] text-neutral-700 mb-4.5">اختر القالب ولوحة الألوان والخط</p>

      <div className="mb-5.5">
        <div className="text-[11.5px] text-neutral-700 font-semibold mb-2">القالب</div>
        <div className="flex gap-2">
          {templates.map((t, i) => (
            <button
              key={t.key}
              onClick={() => update({ templateIndex: i })}
              className={`flex-1 h-[60px] rounded-sm border-2 flex items-end p-1.5 text-[9px] text-white ${
                state.templateIndex === i ? "border-bronze" : "border-neutral-300"
              }`}
              style={{
                background:
                  i === 0
                    ? "linear-gradient(180deg,#5B2333,#401726)"
                    : i === 1
                    ? "linear-gradient(135deg,#A9793C,#7a4a20)"
                    : "linear-gradient(180deg,#4B6455,#33453b)",
              }}
            >
              {t.name}
            </button>
          ))}
        </div>
      </div>

      <div className="mb-5.5">
        <div className="text-[11.5px] text-neutral-700 font-semibold mb-2">نظام الألوان</div>
        <div className="flex gap-2 flex-wrap">
          {palettes.map((p, i) => (
            <button
              key={p.name}
              title={p.name}
              onClick={() => update({ paletteIndex: i })}
              className={`w-[34px] h-[34px] rounded-full border-2 transition-transform ${
                state.paletteIndex === i ? "border-ink scale-110" : "border-transparent"
              }`}
              style={{ background: p.bg }}
            />
          ))}
        </div>
      </div>

      <div>
        <div className="text-[11.5px] text-neutral-700 font-semibold mb-2">الخط</div>
        {fonts.map((f, i) => (
          <button
            key={f.name}
            onClick={() => update({ fontIndex: i })}
            className={`w-full text-right flex justify-between items-center px-3 py-2.5 rounded-sm border mb-2 text-[13px] ${
              state.fontIndex === i ? "border-bronze bg-bronze-dim font-semibold" : "border-neutral-300"
            }`}
            style={{ fontFamily: f.family }}
          >
            {f.name}
            <span>Aa نور</span>
          </button>
        ))}
      </div>
    </div>
  );
}
