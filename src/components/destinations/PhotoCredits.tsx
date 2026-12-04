import type { ExplorePhoto } from "@/data/country-explore";

const link = "underline decoration-line underline-offset-2 hover:text-navy";

/**
 * One quiet line of photo credits (required by CC BY / CC BY-SA): "Photos: Name, Author (licence) · …".
 * All country photos come from Wikimedia Commons (src/data/explore-photos.ts, docs/image-credits.md).
 */
export default function PhotoCredits({ items }: { items: { name: string; photo: ExplorePhoto }[] }) {
  return (
    <p className="mt-6 text-xs leading-5 text-muted">
      Photos:{" "}
      {items.map(({ name, photo: { credit } }, i) => (
        <span key={name}>
          {i > 0 && " · "}
          {name},{" "}
          <a href={credit.source} className={link} rel="noopener noreferrer" target="_blank">
            {credit.author}
          </a>{" "}
          (
          {credit.licenceUrl ? (
            <a href={credit.licenceUrl} className={link} rel="noopener noreferrer license" target="_blank">
              {credit.licence}
            </a>
          ) : (
            credit.licence
          )}
          )
        </span>
      ))}
      , via Wikimedia Commons. Cropped and resized.
    </p>
  );
}
