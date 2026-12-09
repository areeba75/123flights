/**
 * Suspense boundary for airline guides. With Cache Components + Partial Prefetching, `await params` must
 * sit inside a Suspense boundary (node_modules/next/dist/docs: incremental-static-regeneration-cache-components.md).
 * This file provides it at the segment edge, and is the skeleton shown while a guide renders.
 */
export default function Loading() {
  const bar = "animate-pulse rounded bg-mist";
  return (
    <main className="min-h-[150vh]" aria-busy="true" aria-label="Loading airline guide">
      <section className="bg-white">
        <div className="container-site pb-12 pt-6">
          <div className={`${bar} h-4 w-48`} />
          <div className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,1fr)_25rem] lg:gap-12">
            <div>
              <div className="h-14 w-32 animate-pulse rounded-xl bg-mist" />
              <div className={`${bar} mt-6 h-12 w-3/4 rounded-lg`} />
              <div className={`${bar} mt-3 h-4 w-2/3`} />
              <div className={`${bar} mt-2 h-4 w-1/2`} />
              <div className="mt-6 flex gap-3">
                <div className="h-12 w-48 animate-pulse rounded-full bg-mist" />
                <div className="h-12 w-40 animate-pulse rounded-full bg-mist" />
              </div>
              <div className="mt-8 aspect-[16/10] animate-pulse rounded-[2rem] bg-mist" />
            </div>
            <div className="h-[32rem] animate-pulse rounded-3xl bg-mist" />
          </div>
        </div>
      </section>
    </main>
  );
}
