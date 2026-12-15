/**
 * Suspense boundary for seasonal flight pages. With Cache Components, `await params` must sit inside a Suspense
 * boundary; this file provides it at the segment edge and is the skeleton shown while the page renders.
 */
export default function Loading() {
  const bar = "animate-pulse rounded bg-white/15";
  return (
    <main className="min-h-[150vh]" aria-busy="true" aria-label="Loading seasonal flights">
      <section className="bg-navy">
        <div className="container-site space-y-4 pb-14 pt-8">
          <div className={`${bar} h-4 w-48`} />
          <div className={`${bar} h-12 w-2/3 rounded-lg`} />
          <div className={`${bar} h-4 w-1/2`} />
        </div>
      </section>
      <div className="container-site grid gap-4 py-12 sm:grid-cols-2 lg:grid-cols-4">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="h-40 animate-pulse rounded-2xl bg-mist" />
        ))}
      </div>
    </main>
  );
}
