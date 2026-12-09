/**
 * Suspense boundary for holiday country pages. With Cache Components + Partial Prefetching, `await params` must
 * sit inside a Suspense boundary (node_modules/next/dist/docs: incremental-static-regeneration-cache-components.md).
 * This file provides it at the segment edge, and is the skeleton shown while a country page renders.
 */
export default function Loading() {
  const bar = "animate-pulse rounded bg-white/15";
  return (
    <main className="min-h-[150vh]" aria-busy="true" aria-label="Loading holiday destination">
      <section className="bg-navy">
        <div className="container-site space-y-4 pb-14 pt-8">
          <div className={`${bar} h-4 w-48`} />
          <div className={`${bar} h-12 w-2/3 rounded-lg`} />
          <div className={`${bar} h-4 w-1/2`} />
        </div>
      </section>
      <div className="container-site grid gap-4 py-12 sm:grid-cols-2 lg:grid-cols-3">
        {[0, 1, 2].map((i) => (
          <div key={i} className="h-48 animate-pulse rounded-2xl bg-mist" />
        ))}
      </div>
    </main>
  );
}
