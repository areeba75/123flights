import { createHash } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { basename, extname } from "node:path";
import sharp from "sharp";

// Source photos retain their original paths and credits. Run from the project root after changing a hero image.
const sources = [
  ...["accra", "abuja", "bangkok", "cape-town", "delhi", "dubai", "ethiopia", "islamabad", "johannesburg", "lagos", "nairobi", "new-york", "tanzania", "toronto", "uganda", "worldwide", "zimbabwe"].map((name) => `/images/destinations/${name}.jpg`),
  "/images/holidays/destinations/egypt.jpg",
  "/images/holidays/destinations/morocco.jpg",
  "/images/destinations/explore/ghana-independence-arch.webp",
  "/images/destinations/explore/route-lahore-badshahi-mosque.jpg",
  "/images/destinations/explore/route-mumbai-gateway-of-india.jpg",
  "/images/destinations/explore/caribbean-grenada-grand-anse.jpg",
  "/images/airline-deals/ethiopian-airlines/hero.jpg",
  "/images/airline-deals/hero-gate.jpg",
];

const output = "/images/flight-heroes";
await mkdir(`public${output}`, { recursive: true });
const manifest = {};

for (const source of sources) {
  const original = await readFile(`public${source}`);
  const name = basename(source, extname(source));
  const variants = new Map();

  for (const width of [480, 768, 1200, 1600]) {
    const { data, info } = await sharp(original)
      .rotate()
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 74 })
      .toBuffer({ resolveWithObject: true });
    if (variants.has(info.width)) continue;

    const hash = createHash("sha256").update(data).digest("hex").slice(0, 12);
    const url = `${output}/${name}-${info.width}-${hash}.webp`;
    await writeFile(`public${url}`, data);
    variants.set(info.width, url);
  }
  manifest[source] = [...variants].map(([width, src]) => ({ width, src }));
}

await writeFile("src/data/flight-hero-images.json", JSON.stringify(manifest, null, 2) + "\n");
