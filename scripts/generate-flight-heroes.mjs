import { createHash } from "node:crypto";
import { mkdir, readFile, readdir, writeFile } from "node:fs/promises";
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
const airlineDirectory = "/images/airline-deals";
const airlineFolders = await readdir(`public${airlineDirectory}`, { withFileTypes: true });
const purposeDirectory = "/images/holidays/purposes";
const purposeFiles = await readdir(`public${purposeDirectory}`);
const compactSources = [
  ...airlineFolders.filter((entry) => entry.isDirectory()).map(({ name }) => `${airlineDirectory}/${name}/hero.jpg`),
  ...["maldives", "santorini", "cappadocia", "family-beach"].map((name) => `/images/holidays/${name}.jpg`),
  ...purposeFiles.filter((name) => name.endsWith(".webp")).map((name) => `${purposeDirectory}/${name}`),
];

const output = "/images/flight-heroes";
await mkdir(`public${output}`, { recursive: true });
const manifest = {};

for (const source of [...sources, ...compactSources]) {
  const original = await readFile(`public${source}`);
  const name = basename(source, extname(source));
  const variants = new Map();

  const widths = compactSources.includes(source) ? [320, 480, 768, 1080] : [480, 768, 1200, 1600];
  for (const width of widths) {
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
