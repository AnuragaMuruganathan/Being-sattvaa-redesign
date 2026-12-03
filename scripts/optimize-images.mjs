import { mkdir, access, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const base = "https://beingsattvaa.com.sg/wp-content/uploads";
const assets = [
  ["hero-pool", "2024/06/being-sattvva-slider1.webp", 1920],
  ["hero-villa", "2024/06/being-sattvva-slider3.webp", 1920],
  ["hero-garden", "2024/06/being-sattvva-slider4.webp", 1920],
  ["hero-yoga", "2024/06/being-sattvva-slider5.webp", 1920],
  ["about-aerial", "2024/06/DJI_0622.webp", 1400],
  ["about-garden", "2024/06/beingsattvaa-garden.webp", 900],
  ["stay-queen", "2024/06/queen-pavilions.webp", 1400],
  ["stay-duplex", "2024/06/two-bedroom-dupex-pavilions.webp", 1400],
  ["stay-dedari", "2024/06/dedari-pool-suite.webp", 1400],
  ["stay-surya", "2024/06/surya-suite.webp", 1400],
  ["dining-main", "2024/06/food8.webp", 1400],
  ["dining-detail", "2024/06/food3.webp", 800],
  ["dining-table", "2024/06/food6.webp", 800],
  ["healing-spa", "2024/06/beingsattvaa-spa.webp", 1400],
  ["healing-yoga", "2024/06/beingsattvaa-yoga1.webp", 900],
  ["experience-yoga", "2024/09/experiences.webp", 1400],
  ["experience-nature", "2024/06/nature-outdoor.webp", 900],
  ["experience-bali", "2024/06/authentic-bali.webp", 900],
  ["gallery-pool", "2024/06/swimming-pool.webp", 1200],
  ["gallery-retreat", "2024/09/retreat-new.webp", 900],
  ["gallery-one", "2024/10/new-gallery1.webp", 900],
  ["gallery-five", "2024/10/new-gallery5.webp", 900],
  ["gallery-eleven", "2024/10/new-gallery11.webp", 900],
  ["gallery-seventeen", "2024/10/new-gallery17.webp", 900],
  ["contact-ubud", "2024/06/ubud-bg.webp", 1400],
];

const sourceDir = path.resolve("source-assets");
const outputDir = path.resolve("public/images");
await mkdir(sourceDir, { recursive: true });
await mkdir(outputDir, { recursive: true });

const exists = (file) => access(file).then(() => true).catch(() => false);

for (const [name, source, width] of assets) {
  const output = path.join(outputDir, `${name}.webp`);
  if (await exists(output)) {
    console.log(`kept ${name}.webp`);
    continue;
  }
  const extension = path.extname(source);
  const sourceFile = path.join(sourceDir, `${name}${extension}`);
  if (!(await exists(sourceFile))) {
    const response = await fetch(`${base}/${source}`, { headers: { "user-agent": "Mozilla/5.0" } });
    if (!response.ok) throw new Error(`${response.status} downloading ${source}`);
    await sharp(Buffer.from(await response.arrayBuffer())).toFile(sourceFile);
  }
  await sharp(sourceFile)
    .rotate()
    .resize({ width, withoutEnlargement: true })
    .webp({ quality: 76, effort: 5, smartSubsample: true })
    .toFile(output);
  const metadata = await sharp(output).metadata();
  console.log(`${name}.webp ${metadata.width}x${metadata.height}`);
}

for (const [source, destination] of [
  ["2024/06/logo-beingsattvaa-colour.png", "logo-colour.png"],
  ["2024/06/logo-beingsattvaa-white.png", "logo-white.png"],
]) {
  const output = path.join(outputDir, destination);
  if (await exists(output)) continue;
  const response = await fetch(`${base}/${source}`);
  if (!response.ok) throw new Error(`${response.status} downloading ${source}`);
  await writeFile(output, Buffer.from(await response.arrayBuffer()));
}

const fontDir = path.resolve("public/fonts");
await mkdir(fontDir, { recursive: true });
const fontPath = path.join(fontDir, "fauna-one-latin.woff2");
if (!(await exists(fontPath))) {
  const response = await fetch("https://s2o.f9e.myftpupload.com/wp-content/uploads/elementor/google-fonts/fonts/faunaone-wlpzgwtpbvpjpcuwkueb3kzk.woff2");
  if (!response.ok) throw new Error(`${response.status} downloading Fauna One`);
  await writeFile(fontPath, Buffer.from(await response.arrayBuffer()));
}
