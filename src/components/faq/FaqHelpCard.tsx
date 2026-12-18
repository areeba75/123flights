/** Optional trip guidance and actions beneath the shared FAQ heading. */
export default function FaqHelpCard({
  lead,
  title,
  text,
  facts,
  children,
}: {
  lead?: React.ReactNode;
  title: string;
  text: string;
  facts?: { label: string; items: string[] };
  children: React.ReactNode;
}) {
  return (
    <div className="mt-4 border-t border-line pt-4">
      <div className="flex flex-wrap items-center gap-2">
        {lead}
        <p className="font-semibold text-navy">{title}</p>
      </div>
      <p className="mt-1 text-sm leading-6 text-muted">{text}</p>
      {facts && facts.items.length > 0 && (
        <p className="mt-2 text-xs leading-5 text-muted">
          <span className="font-semibold text-navy">{facts.label}</span> ? {facts.items.join(" ? ")}
        </p>
      )}
      <div className="mt-4 flex flex-wrap items-center gap-3">{children}</div>
    </div>
  );
}
