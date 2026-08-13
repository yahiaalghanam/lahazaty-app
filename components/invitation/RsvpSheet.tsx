"use client";
import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { EventRecord } from "@/lib/types";
import { submitRsvp, getGuestById, isSupabaseConfigured } from "@/lib/data";

export default function RsvpSheet({ event }: { event: EventRecord }) {
  const searchParams = useSearchParams();
  const guestId = searchParams.get("g");

  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<"family" | "individual">(event.genderSegregated ? "family" : "individual");
  const [hall, setHall] = useState<"men" | "women">("men");
  const [count, setCount] = useState(2);
  const [name, setName] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [prefillReady, setPrefillReady] = useState(!guestId);

  // Arrived via a personalized link (?g=<guestId>) — pre-fill the form
  // from the existing pre-loaded guest record instead of starting blank.
  useEffect(() => {
    if (!guestId) return;
    getGuestById(guestId).then((guest) => {
      if (guest) {
        setName(guest.name);
        if (guest.hall) setHall(guest.hall);
        if (guest.guestCount) setCount(guest.guestCount);
      }
      setPrefillReady(true);
    });
  }, [guestId]);

  async function handleSubmit() {
    if (!isSupabaseConfigured()) {
      // No live database yet — demo the flow without a real write.
      setSubmitted(true);
      return;
    }
    setSubmitting(true);
    setError(null);
    const result = await submitRsvp({
      eventId: event.id,
      guestId: guestId ?? undefined,
      name: name || event.namesDisplay,
      hall: event.genderSegregated && mode === "family" ? hall : null,
      guestCount: count,
    });
    setSubmitting(false);
    if (result.ok) setSubmitted(true);
    else setError("تعذّر إرسال الردّ — تحقق من الاتصال وحاول مرة أخرى");
  }

  return (
    <>
      <div className="fixed bottom-0 inset-x-0 max-w-[640px] mx-auto px-5 pb-[calc(14px+env(safe-area-inset-bottom))] pt-3.5 bg-gradient-to-t from-parchment to-transparent z-30">
        <button
          onClick={() => setOpen(true)}
          className={`w-full h-[50px] rounded-sm font-display-ar text-[15.5px] font-semibold shadow-md transition active:scale-[0.97] ${
            submitted ? "bg-sage text-parchment" : "bg-bronze text-parchment"
          }`}
        >
          {submitted ? "✓ تم تأكيد حضورك" : "الرد على الدعوة"}
        </button>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 bg-ink/50" onClick={() => setOpen(false)}>
          <div
            className="fixed z-51 left-1/2 bottom-0 -translate-x-1/2 w-full max-w-[640px] max-h-[88vh] overflow-y-auto bg-parchment rounded-t-[20px] px-6 pb-8 shadow-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-10 h-1 bg-neutral-300 rounded-full mx-auto my-2.5" />

            {!submitted ? (
              <>
                <h3 className="text-lg font-display-ar mb-1">الرد على الدعوة</h3>
                <p className="text-[13px] text-neutral-700 mb-5">يسعدنا تأكيد حضوركم قبل ١٠ نوفمبر</p>

                <div className="flex bg-parchment-dim rounded-sm p-0.5 mb-4">
                  {(["family", "individual"] as const).map((m) => (
                    <button
                      key={m}
                      onClick={() => setMode(m)}
                      className={`flex-1 py-2.5 text-[13.5px] rounded-md transition ${
                        mode === m ? "bg-parchment font-semibold shadow-sm" : "text-neutral-700"
                      }`}
                    >
                      {m === "family" ? "بالأسرة" : "فردي"}
                    </button>
                  ))}
                </div>

                <div className="mb-4 relative">
                  <input
                    id="rsvp-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder=" "
                    className="peer w-full border border-neutral-300 rounded-sm bg-parchment px-3.5 pt-4 pb-2 text-[15px] focus:outline-none focus:border-bronze"
                  />
                  <label
                    htmlFor="rsvp-name"
                    className="absolute right-3.5 top-3.5 text-[15px] text-neutral-700 bg-parchment px-1 transition-all pointer-events-none peer-focus:-top-1.5 peer-focus:text-[11px] peer-focus:text-bronze peer-[:not(:placeholder-shown)]:-top-1.5 peer-[:not(:placeholder-shown)]:text-[11px]"
                  >
                    {mode === "family" ? "اسم الأسرة" : "الاسم الكامل"}
                  </label>
                </div>

                {event.genderSegregated && mode === "family" && (
                  <div className="mb-4">
                    <div className="text-[13px] text-neutral-700 mb-2">أي قسم راح تحضروا؟</div>
                    <div className="flex gap-2">
                      {(["men", "women"] as const).map((h) => (
                        <div
                          key={h}
                          onClick={() => setHall(h)}
                          className={`flex-1 p-3 rounded-sm border text-center text-[13.5px] cursor-pointer transition ${
                            hall === h ? "border-bronze bg-bronze-dim font-semibold" : "border-neutral-300"
                          }`}
                        >
                          {h === "men" ? "قسم الرجال" : "قسم النساء"}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex items-center justify-between py-1 mb-4">
                  <div>
                    <div className="text-sm">عدد الحضور</div>
                    <div className="text-[11.5px] text-neutral-700">بحد أقصى ٦ أشخاص</div>
                  </div>
                  <div className="flex items-center gap-3.5">
                    <button
                      onClick={() => setCount((c) => Math.max(1, c - 1))}
                      className="w-8 h-8 rounded-full border border-neutral-300 text-lg"
                    >
                      −
                    </button>
                    <span className="font-display-ar font-semibold w-4 text-center">{count.toLocaleString("ar-EG")}</span>
                    <button
                      onClick={() => setCount((c) => Math.min(6, c + 1))}
                      className="w-8 h-8 rounded-full border border-neutral-300 text-lg"
                    >
                      +
                    </button>
                  </div>
                </div>

                {error && <p className="text-rust text-[12.5px] mb-3 text-center">{error}</p>}

                <button
                  onClick={handleSubmit}
                  disabled={submitting || !prefillReady}
                  className="w-full h-[50px] rounded-sm bg-bronze text-parchment font-display-ar font-semibold active:scale-[0.98] transition disabled:opacity-60"
                >
                  {submitting ? "جارٍ الإرسال..." : "تأكيد الحضور"}
                </button>
              </>
            ) : (
              <div className="text-center py-3">
                <div className="w-14 h-14 rounded-full bg-sage mx-auto mb-4 flex items-center justify-center">
                  <svg viewBox="0 0 24 24" fill="none" stroke="#FBF7F1" strokeWidth={2.4} className="w-6 h-6">
                    <path d="M5 12l5 5L19 8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <h3 className="text-lg font-display-ar mb-1.5">تم تأكيد حضوركم 🤍</h3>
                <p className="text-[13.5px] text-neutral-700 mb-2">
                  بانتظاركم — {mode === "family" && event.genderSegregated ? (hall === "men" ? "قسم الرجال" : "قسم النساء") : "الحضور الفردي"}
                </p>
                {!isSupabaseConfigured() && (
                  <p className="text-[11.5px] text-rust mb-3">
                    ⚠ وضع تجريبي — لم يُحفظ هذا الردّ في أي قاعدة بيانات (Supabase غير متصل)
                  </p>
                )}
                <button
                  onClick={() => setOpen(false)}
                  className="w-full py-3 rounded-sm border border-neutral-300 text-[13.5px] mt-3"
                >
                  تم
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
