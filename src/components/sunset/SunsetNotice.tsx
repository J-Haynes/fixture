// Shown over the whole app while Fixture is switched off (Dec 2026). The sync is stopped, so the
// fixtures underneath are frozen at the last update; the page is blurred and made inert so nobody
// reads them as current. To bring the app back, remove this and the `inert` wrapper in layout.tsx.
export function SunsetNotice() {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/60 p-6 backdrop-blur-md">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="sunset-title"
        className="w-full max-w-sm rounded-2xl border border-zinc-800 bg-zinc-900 p-6 shadow-2xl"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/icon.svg" alt="" width={48} height={48} className="mb-4 rounded-xl" />
        <h1 id="sunset-title" className="text-lg font-semibold text-zinc-50">
          Fixture is off for now
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-zinc-300">
          Fixtures and scores stopped updating on 13 December 2026, so anything behind this message is out of date.
        </p>
        <p className="mt-3 text-sm leading-relaxed text-zinc-300">
          It may come back when the NRL and AFL seasons start. Thanks for using it.
        </p>
      </div>
    </div>
  );
}
