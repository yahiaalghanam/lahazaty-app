"use client";
export default function Toast({ message }: { message: string | null }) {
  return (
    <div
      className={`fixed bottom-6 left-1/2 -translate-x-1/2 bg-ink text-parchment px-5 py-3 rounded-sm text-[13px] z-[60] transition-all duration-300 whitespace-nowrap ${
        message ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5 pointer-events-none"
      }`}
    >
      {message}
    </div>
  );
}
