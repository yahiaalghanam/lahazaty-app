import Link from "next/link";

export default function Home() {
  // Simple visible diagnostic — NEXT_PUBLIC_ vars are readable here since
  // this runs both on the server and gets inlined into the client bundle.
  const configured = Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);

  return (
    <main className="min-h-screen flex items-center justify-center bg-neutral-900 text-parchment p-8">
      <div className="text-center">
        <h1 className="font-display-ar text-2xl mb-3">لحظاتي</h1>
        <p className="text-neutral-300 mb-3 text-sm">نسخة تطوير مبدئية</p>
        <div
          className={`inline-block text-xs px-3 py-1.5 rounded-full mb-6 ${
            configured ? "bg-sage/20 text-sage border border-sage" : "bg-rust/20 text-rust border border-rust"
          }`}
        >
          {configured ? "✓ Supabase متصل — بيانات حقيقية" : "⚠ Supabase غير متصل — mock data"}
        </div>
        <div className="flex flex-col gap-3">
          <Link href="/i/nour-sultan" className="inline-block bg-bronze text-parchment px-6 py-3 rounded-sm font-display-ar">
            افتح دعوة تجريبية ←
          </Link>
          <Link href="/dashboard/evt_1" className="inline-block border border-neutral-500 text-parchment px-6 py-3 rounded-sm font-display-ar">
            لوحة التحكم ←
          </Link>
          <Link href="/editor/evt_1" className="inline-block border border-neutral-500 text-parchment px-6 py-3 rounded-sm font-display-ar">
            المحرّر ←
          </Link>
        </div>
      </div>
    </main>
  );
}
