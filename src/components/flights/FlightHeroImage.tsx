import Image, { getImageProps } from "next/image";
import manifest from "@/data/flight-hero-images.json";

const flightHeroImages: Partial<Record<string, { width: number; src: string }[]>> = manifest;

export default function FlightHeroImage({
  src,
  alt,
  sizes = "100vw",
  className,
  loading = "eager",
  fetchPriority = "high",
}: {
  src: string;
  alt: string;
  sizes?: string;
  className?: string;
  loading?: "eager" | "lazy";
  fetchPriority?: "high" | "low" | "auto";
}) {
  const variants = flightHeroImages[src];
  if (!variants?.length) {
    return <Image src={src} alt={alt} sizes={sizes} className={className} fill loading={loading} fetchPriority={fetchPriority} />;
  }

  const { props } = getImageProps({
    src: variants[0].src,
    alt,
    fill: true,
    unoptimized: true,
    loading,
    fetchPriority,
    className,
  });

  // Next supplies the fill positioning. Pre-encoded variants bypass the request-time optimiser.
  // eslint-disable-next-line @next/next/no-img-element
  return <img {...props} alt={alt} sizes={sizes} srcSet={variants.map(({ src: url, width }) => `${url} ${width}w`).join(", ")} />;
}
