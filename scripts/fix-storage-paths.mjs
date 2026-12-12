import fs from "node:fs";
import path from "node:path";
import { PrismaClient } from "@prisma/client";

// Load .env files manually
const envFiles = [".env", ".env.local"];
for (const f of envFiles) {
  const p = path.join(process.cwd(), f);
  if (fs.existsSync(p)) {
    const content = fs.readFileSync(p, "utf8");
    content.split("\n").forEach(line => {
      const [key, ...valueParts] = line.split("=");
      if (key && valueParts.length > 0) {
        process.env[key.trim()] = valueParts.join("=").trim().replace(/^["']|["']$/g, "");
      }
    });
  }
}

const prisma = new PrismaClient();
const projectRoot = process.cwd();
const sampleDir = path.join(projectRoot, "public", "uploads", "sample");
const localStorageRoot = path.join(projectRoot, "storage");

async function main() {
  const fileRecords = await prisma.storedFile.findMany();

  console.log(`Checking ${fileRecords.length} total file records against LOCAL storage...`);

  for (const record of fileRecords) {
    const absPath = path.join(localStorageRoot, record.storagePath);
    const exists = fs.existsSync(absPath);
    
    if (!exists) {
      console.log(`MISSING LOCAL: ${record.originalName} at ${absPath}`);
      
      // Try to find it in public/uploads/sample
      const possibleNames = [
        record.originalName,
        record.originalName.replace(/ /g, "_"),
        record.originalName.replace(/_/g, " "),
        record.originalName.replace(/-/g, " "),
        record.originalName.replace(/ /g, "-"),
        record.originalName.replace(/ /g, " (2)"), // for "Afghanistan (2).xlsx"
      ];

      let foundSource = null;
      for (const name of possibleNames) {
        const sourcePath = path.join(sampleDir, name);
        if (fs.existsSync(sourcePath)) {
          foundSource = sourcePath;
          break;
        }
      }

      if (foundSource) {
        console.log(`Found source at: ${foundSource}. Restoring to LOCAL storage...`);
        await fs.promises.mkdir(path.dirname(absPath), { recursive: true });
        await fs.promises.copyFile(foundSource, absPath);
        console.log(`Successfully restored ${record.originalName} to local storage.`);
      } else {
        console.warn(`Could not find source for ${record.originalName} in public uploads.`);
      }
    }
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
