/** Skeleton while a flight's details load (e.g. a fare not prerendered at build time). */
export default function Loading() {
  const block = "animate-pulse rounded-3xl bg-white";
  return (
    <main className="min-h-[150vh] bg-mist" aria-busy="true" aria-label="Loading flight details">
      <div className="border-b border-line bg-white">
        <div className="container-site space-y-3 pb-8 pt-6">
          <div className="h-4 w-40 animate-pulse rounded bg-mist" />
          <div className="h-10 w-2/3 animate-pulse rounded-lg bg-mist" />
          <div className="h-4 w-1/2 animate-pulse rounded bg-mist" />
        </div>
      </div>
      <div className="container-site grid gap-6 py-8 lg:grid-cols-[minmax(0,1fr)_21rem]">
        <div className="grid gap-6">
          <div className={`${block} h-64`} />
          <div className={`${block} h-80`} />
          <div className={`${block} h-48`} />
        </div>
        <div className={`${block} h-96`} />
      </div>
    </main>
  );
}
