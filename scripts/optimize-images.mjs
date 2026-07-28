import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = process.cwd();
const imageDir = path.join(root, "public", "images");
const backupDir = path.join(
  root,
  "asset-backups",
  `images-original-${new Date().toISOString().replace(/[:.]/g, "-")}`,
);
const siteHtmlPath = path.join(root, "app", "siteHtml.tsx");

const minBytes = 180 * 1024;
const maxDimension = 1800;
const webpQuality = 80;

function isImage(file) {
  return /\.(png|jpe?g|webp)$/i.test(file);
}

function safeInside(parent, child) {
  const rel = path.relative(parent, child);
  return rel && !rel.startsWith("..") && !path.isAbsolute(rel);
}

async function backupFile(source) {
  const target = path.join(backupDir, path.basename(source));
  await fs.mkdir(backupDir, { recursive: true });
  await fs.copyFile(source, target);
}

async function optimize() {
  const files = (await fs.readdir(imageDir)).filter(isImage);
  let siteHtml = await fs.readFile(siteHtmlPath, "utf8");
  const report = [];

  for (const file of files) {
    const source = path.join(imageDir, file);
    const stat = await fs.stat(source);
    if (stat.size < minBytes) continue;

    const parsed = path.parse(file);
    const isWebp = parsed.ext.toLowerCase() === ".webp";
    if (isWebp && parsed.name.endsWith("-compressed")) continue;
    const targetName = isWebp ? `${parsed.name}-compressed.webp` : `${parsed.name}.webp`;
    const target = path.join(imageDir, targetName);
    const temp = path.join(imageDir, `${parsed.name}.tmp.webp`);

    if (!safeInside(imageDir, source) || !safeInside(imageDir, target) || !safeInside(imageDir, temp)) {
      throw new Error(`Unsafe path for ${file}`);
    }

    await backupFile(source);

    const image = sharp(source).rotate();
    const meta = await image.metadata();
    const resize =
      Math.max(meta.width ?? 0, meta.height ?? 0) > maxDimension
        ? { width: maxDimension, height: maxDimension, fit: "inside", withoutEnlargement: true }
        : undefined;

    const optimizedBuffer = await image
      .resize(resize)
      .webp({ quality: webpQuality, effort: 6 })
      .toBuffer();
    const optimized = { size: optimizedBuffer.length };

    if (optimized.size >= stat.size) {
      report.push(`${file}: kept original (${stat.size} bytes)`);
      continue;
    }

    await fs.writeFile(temp, optimizedBuffer);
    await fs.rename(temp, target);
    siteHtml = siteHtml.split(`/images/${file}`).join(`/images/${targetName}`);

    if (target !== source) {
      try {
        await fs.unlink(source);
      } catch (error) {
        report.push(`${file}: optimized, but original could not be removed (${error.code})`);
      }
    }

    report.push(`${file}: ${stat.size} -> ${optimized.size}`);
  }

  await fs.writeFile(siteHtmlPath, siteHtml, "utf8");
  console.log(`Backup: ${backupDir}`);
  console.log(report.join("\n"));
}

optimize().catch((error) => {
  console.error(error);
  process.exit(1);
});
