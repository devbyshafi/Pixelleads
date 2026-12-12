import fs from "node:fs";
import path from "node:path";

process.env.NODE_ENV = process.env.NODE_ENV || "development";

for (const fileName of [".env", ".env.local"]) {
  const filePath = path.join(process.cwd(), fileName);
  if (!fs.existsSync(filePath)) {
    continue;
  }

  const content = fs.readFileSync(filePath, "utf8");
  for (const line of content.split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) {
      continue;
    }

    const [key, ...valueParts] = trimmed.split("=");
    if (!key || valueParts.length === 0 || process.env[key.trim()]) {
      continue;
    }

    process.env[key.trim()] = valueParts.join("=").trim().replace(/^["']|["']$/g, "");
  }
}

const prisma = (await import("../src/server/prisma.mjs")).default;
const { rebuildDatasetPreview } = await import("../src/server/catalog/preview.mjs");

async function main() {
  const versions = await prisma.datasetVersion.findMany({
    select: {
      id: true,
      version: true,
      dataset: {
        select: {
          slug: true,
        },
      },
    },
    orderBy: [{ createdAt: "asc" }],
  });

  console.log(`Rebuilding previews for ${versions.length} dataset versions...`);

  let rebuilt = 0;
  let failed = 0;

  for (const version of versions) {
    const label = `${version.dataset.slug} v${version.version}`;

    try {
      await rebuildDatasetPreview({ versionId: version.id });
      rebuilt += 1;
      console.log(`preview:ready ${label}`);
    } catch (error) {
      failed += 1;
      console.error(`preview:failed ${label} :: ${error.message}`);
    }
  }

  console.log(`Done. Rebuilt: ${rebuilt}. Failed: ${failed}.`);

  if (failed > 0) {
    process.exitCode = 1;
  }
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
