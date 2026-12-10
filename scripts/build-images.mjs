/**
 * Image pipeline — run with `npm run images`.
 *
 * Reads the photographs in `Assets/`, writes responsive WebP variants to
 * `public/images/optimized/`, extracts a trimmed monogram for the header, and
 * exports `src/data/imageManifest.ts` with sizes and inline blur placeholders.
 *
 * Re-run whenever a photograph is added or replaced.
 */
import { mkdir, readdir, rm, writeFile } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const ROOT = process.cwd()
const SOURCE_DIR = path.join(ROOT, 'Assets')
const OUTPUT_DIR = path.join(ROOT, 'public', 'images', 'optimized')
const BRAND_DIR = path.join(ROOT, 'public', 'brand')
const MANIFEST_FILE = path.join(ROOT, 'src', 'data', 'imageManifest.ts')

const WIDTHS = [480, 960, 1440, 1920]
const RASTER = /\.(png|jpe?g|webp)$/i

/**
 * Retina targets. Sources below 1280px are doubled (bounded at 2560) with
 * Lanczos + a light sharpen so large screens do not upscale in the browser.
 * The hero gets an explicit 2560px master.
 */
const TARGET_WIDTH = {
  'hero-lake-geneva': 2560,
  'story-terrace': 1728,
  'story-lobby': 1100,
}

await rm(OUTPUT_DIR, { recursive: true, force: true })
await mkdir(OUTPUT_DIR, { recursive: true })
await mkdir(BRAND_DIR, { recursive: true })
await mkdir(path.dirname(MANIFEST_FILE), { recursive: true })

const files = (await readdir(SOURCE_DIR))
  .filter((file) => RASTER.test(file) && !/^logo/i.test(file))
  .sort()

const entries = []

for (const file of files) {
  const name = path.basename(file, path.extname(file))
  const source = path.join(SOURCE_DIR, file)
  const { width = 0, height = 0 } = await sharp(source).metadata()

  const desired = TARGET_WIDTH[name] ?? (width < 1280 ? width * 2 : width)
  const targetWidth = Math.min(2560, Math.max(width, desired))
  const base =
    targetWidth > width
      ? await sharp(source)
          .resize({ width: targetWidth, kernel: 'lanczos3' })
          .sharpen({ sigma: 0.55, m1: 0.45, m2: 1.2 })
          .toBuffer()
      : source
  const { width: masterWidth = width, height: masterHeight = height } =
    await sharp(base).metadata()

  const widths = [...new Set([...WIDTHS.filter((w) => w <= masterWidth), masterWidth])].sort(
    (a, b) => a - b,
  )
  const sources = []

  for (const w of widths) {
    const output = path.join(OUTPUT_DIR, `${name}-${w}.webp`)
    const info = await sharp(base)
      .resize({ width: w, withoutEnlargement: true })
      .webp({ quality: name.startsWith('hero') ? 86 : 82, effort: 5 })
      .toFile(output)

    sources.push({
      width: w,
      height: info.height,
      file: `images/optimized/${name}-${w}.webp`,
    })
  }

  const blur = await sharp(base).resize({ width: 24 }).webp({ quality: 35 }).toBuffer()

  entries.push({
    name,
    width: masterWidth,
    height: masterHeight,
    ratio: Number((masterWidth / masterHeight).toFixed(3)),
    blur: `data:image/webp;base64,${blur.toString('base64')}`,
    sources,
  })

  console.log(
    `${name}: ${width}×${height} → ${masterWidth}×${masterHeight} → ${widths.join(', ')}px`,
  )
}

const logo = path.join(SOURCE_DIR, 'logo.png')

// The supplied mark is a 72×69 PNG with the wordmark baked in. Crop the
// monogram for the header (the wordmark is set as live text beside it) and keep
// the full lockup for social cards.
await sharp(logo)
  .extract({ left: 8, top: 0, width: 56, height: 42 })
  .png()
  .toFile(path.join(BRAND_DIR, 'monogram.png'))
await sharp(logo).png().toFile(path.join(BRAND_DIR, 'logo.png'))
console.log('brand: monogram.png, logo.png')

// Social card: the hero photograph, cropped to the 1200×630 OG ratio.
await sharp(path.join(SOURCE_DIR, 'hero-lake-geneva.png'))
  .resize(1200, 630, { fit: 'cover', position: 'centre' })
  .modulate({ brightness: 0.94 })
  .jpeg({ quality: 82, mozjpeg: true })
  .toFile(path.join(ROOT, 'public', 'og.jpg'))
console.log('social: og.jpg')

// Window-light masks for the hero. Three vertical bands let the lights in each
// wing dim and relight independently; the matching reflection masks darken the
// water below them in sync. Generated from the same canvas as the photograph so
// `mask-size: cover` lines up with the image at every viewport.
const heroSource = path.join(SOURCE_DIR, 'hero-lake-geneva.png')
const heroRaw = await sharp(heroSource).ensureAlpha().raw().toBuffer({ resolveWithObject: true })
const { width: heroWidth, height: heroHeight } = heroRaw.info
const bands = [
  [240, 700],
  [700, 1040],
  [1040, 1520],
]
const windows = bands.map(() => Buffer.alloc(heroWidth * heroHeight * 4))

for (let y = 0; y < heroHeight; y++) {
  for (let x = 0; x < heroWidth; x++) {
    const i = (y * heroWidth + x) * 4
    const r = heroRaw.data[i]
    const g = heroRaw.data[i + 1]
    const b = heroRaw.data[i + 2]
    const inBuilding = x > 240 && x < 1520 && y > 360 && y < 840
    if (!inBuilding || r <= 128 || r - b <= 26 || r - g <= 5) continue

    const alpha = Math.min(255, Math.round((r - 110) * 2.4))
    const band = bands.findIndex(([from, to]) => x >= from && x < to)
    if (band < 0) continue
    const buffer = windows[band]
    buffer[i] = 255
    buffer[i + 1] = 255
    buffer[i + 2] = 255
    buffer[i + 3] = alpha
  }
}

const maskMeta = { width: heroWidth, height: heroHeight, channels: 4 }
for (const [index, buffer] of windows.entries()) {
  await sharp(buffer, { raw: maskMeta })
    .blur(0.7)
    .webp({ quality: 88, alphaQuality: 95 })
    .toFile(path.join(BRAND_DIR, `windows-${index}.webp`))

  const reflection = Buffer.alloc(heroWidth * heroHeight * 4)
  const [from, to] = bands[index]
  const feather = 70

  for (let y = 828; y < heroHeight; y++) {
    const depth = (y - 828) / (heroHeight - 828)
    for (let x = Math.max(0, from - feather); x < Math.min(heroWidth, to + feather); x++) {
      const edge = Math.min(1, (x - (from - feather)) / feather, (to + feather - x) / feather)
      const alpha = Math.round(150 * (1 - depth * 0.55) * edge)
      if (alpha <= 0) continue
      const i = (y * heroWidth + x) * 4
      reflection[i] = 0
      reflection[i + 1] = 0
      reflection[i + 2] = 0
      reflection[i + 3] = alpha
    }
  }

  await sharp(reflection, { raw: maskMeta })
    .blur(7)
    .webp({ quality: 82, alphaQuality: 90 })
    .toFile(path.join(BRAND_DIR, `reflection-${index}.webp`))
}
console.log('hero masks: windows-0…2.webp, reflection-0…2.webp')

const manifest = `/**
 * Generated by \`npm run images\` — do not edit by hand.
 *
 * Each entry lists the responsive WebP variants for one photograph plus a
 * base64 blur placeholder used by the <Photo> component while it loads.
 */
export type ImageSource = { width: number; height: number; file: string }

export type ImageEntry = {
  width: number
  height: number
  ratio: number
  blur: string
  sources: ImageSource[]
}

export const images: Record<string, ImageEntry> = {
${entries
  .map(
    (entry) => `  '${entry.name}': {
    width: ${entry.width},
    height: ${entry.height},
    ratio: ${entry.ratio},
    blur: '${entry.blur}',
    sources: [
${entry.sources
  .map(
    (source) =>
      `      { width: ${source.width}, height: ${source.height}, file: '${source.file}' },`,
  )
  .join('\n')}
    ],
  },`,
  )
  .join('\n')}
}
`

await writeFile(MANIFEST_FILE, manifest)
console.log(`manifest: ${path.relative(ROOT, MANIFEST_FILE)} (${entries.length} images)`)
