import { readFile, writeFile } from "node:fs/promises";
import sharp from "sharp";

const sourcePath = new URL("../public/assets/img/footer-logo.png", import.meta.url);
const svgPath = new URL("../public/pixelleads-p.svg", import.meta.url);
const publicIcoPath = new URL("../public/favicon.ico", import.meta.url);
const appIcoPath = new URL("../src/app/favicon.ico", import.meta.url);
const appleIconPath = new URL("../public/apple-touch-icon.png", import.meta.url);

const SOURCE_BACKGROUND = [251, 251, 243];
const SOURCE_FOREGROUND = [7, 47, 31];
const LIGHT_MODE_COLOR = { r: 7, g: 61, b: 46 };
const DARK_MODE_COLOR = { r: 131, g: 217, b: 197 };
const FALLBACK_COLOR = { r: 35, g: 151, b: 127 };

function wrapPngAsIco(png, size) {
  const headerSize = 6;
  const directorySize = 16;
  const dataOffset = headerSize + directorySize;
  const ico = Buffer.alloc(dataOffset + png.length);

  ico.writeUInt16LE(0, 0);
  ico.writeUInt16LE(1, 2);
  ico.writeUInt16LE(1, 4);
  ico.writeUInt8(size === 256 ? 0 : size, 6);
  ico.writeUInt8(size === 256 ? 0 : size, 7);
  ico.writeUInt8(0, 8);
  ico.writeUInt8(0, 9);
  ico.writeUInt16LE(1, 10);
  ico.writeUInt16LE(32, 12);
  ico.writeUInt32LE(png.length, 14);
  ico.writeUInt32LE(dataOffset, 18);
  png.copy(ico, dataOffset);

  return ico;
}

function channelCoverage(value, background, foreground) {
  return (background - value) / (background - foreground);
}

async function extractBrandMark() {
  const { data, info } = await sharp(await readFile(sourcePath))
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const mark = Buffer.alloc(info.width * info.height * 4);

  for (let pixel = 0; pixel < info.width * info.height; pixel += 1) {
    const offset = pixel * 4;
    if (data[offset + 3] === 0) continue;

    const coverage = [0, 1, 2]
      .map((channel) => channelCoverage(
        data[offset + channel],
        SOURCE_BACKGROUND[channel],
        SOURCE_FOREGROUND[channel]
      ))
      .sort((a, b) => a - b)[1];
    mark[offset] = 255;
    mark[offset + 1] = 255;
    mark[offset + 2] = 255;
    mark[offset + 3] = Math.round(Math.max(0, Math.min(1, coverage)) * 255);
  }

  return sharp(mark, {
    raw: { width: info.width, height: info.height, channels: 4 },
  })
    .trim({ background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toBuffer();
}

async function renderMark(mask, size, color, padding) {
  const innerSize = size - padding * 2;
  const { data: resized, info } = await sharp(mask)
    .resize(innerSize, innerSize, {
      fit: "contain",
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    })
    .extend({
      top: padding,
      right: padding,
      bottom: padding,
      left: padding,
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    })
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const rgba = Buffer.alloc(size * size * 4);

  for (let pixel = 0; pixel < size * size; pixel += 1) {
    const offset = pixel * 4;
    rgba[offset] = color.r;
    rgba[offset + 1] = color.g;
    rgba[offset + 2] = color.b;
    rgba[offset + 3] = resized[pixel * info.channels + 3];
  }

  return sharp(rgba, {
    raw: { width: size, height: size, channels: 4 },
  }).png().toBuffer();
}

const brandMask = await extractBrandMark();
const lightModePng = await renderMark(brandMask, 128, LIGHT_MODE_COLOR, 8);
const darkModePng = await renderMark(brandMask, 128, DARK_MODE_COLOR, 8);
const faviconPng = await renderMark(brandMask, 32, FALLBACK_COLOR, 2);
const appleIcon = await renderMark(brandMask, 180, LIGHT_MODE_COLOR, 12);
const faviconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" role="img" aria-label="Pixelleads P">
  <style>
    .dark-mode { display: none; }
    @media (prefers-color-scheme: dark) {
      .light-mode { display: none; }
      .dark-mode { display: inline; }
    }
  </style>
  <image class="light-mode" width="128" height="128" href="data:image/png;base64,${lightModePng.toString("base64")}" />
  <image class="dark-mode" width="128" height="128" href="data:image/png;base64,${darkModePng.toString("base64")}" />
</svg>
`;
const faviconIco = wrapPngAsIco(faviconPng, 32);

await Promise.all([
  writeFile(svgPath, faviconSvg),
  writeFile(publicIcoPath, faviconIco),
  writeFile(appIcoPath, faviconIco),
  writeFile(appleIconPath, appleIcon),
]);

console.log("Generated the transparent favicon from the original Pixelleads dotted P.");
