import fs from "node:fs";
import path from "node:path";

const projectRoot = process.cwd();
const targets = [
  { path: "src_old", type: "dir" },
  { path: "storage/tmp", type: "dir", contentOnly: true },
  { path: ".next/cache", type: "dir", contentOnly: true },
];

function getDirSize(dirPath) {
  let size = 0;
  if (!fs.existsSync(dirPath)) return 0;
  
  const files = fs.readdirSync(dirPath);
  for (const file of files) {
    const filePath = path.join(dirPath, file);
    const stats = fs.statSync(filePath);
    if (stats.isDirectory()) {
      size += getDirSize(filePath);
    } else {
      size += stats.size;
    }
  }
  return size;
}

function deleteRecursive(dirPath, contentOnly = false) {
  if (!fs.existsSync(dirPath)) return;
  
  const files = fs.readdirSync(dirPath);
  for (const file of files) {
    const filePath = path.join(dirPath, file);
    const stats = fs.statSync(filePath);
    if (stats.isDirectory()) {
      deleteRecursive(filePath, false);
    } else {
      fs.unlinkSync(filePath);
    }
  }
  
  if (!contentOnly) {
    fs.rmdirSync(dirPath);
  }
}

async function main() {
  let totalSaved = 0;

  console.log("Starting workspace cleanup...");

  for (const target of targets) {
    const fullPath = path.join(projectRoot, target.path);
    if (fs.existsSync(fullPath)) {
      const size = getDirSize(fullPath);
      totalSaved += size;
      
      console.log(`Cleaning ${target.path} (${(size / 1024 / 1024).toFixed(2)} MB)...`);
      deleteRecursive(fullPath, target.contentOnly);
      console.log(`Cleaned ${target.path}.`);
    } else {
      console.log(`Skipping ${target.path} (not found).`);
    }
  }

  console.log("\nCleaning redundant sample uploads...");
  const sampleUploadsDir = path.join(projectRoot, "public/uploads/sample");
  const localStorageSamples = path.join(projectRoot, "storage/samples");

  if (fs.existsSync(sampleUploadsDir)) {
    const files = fs.readdirSync(sampleUploadsDir);
    for (const file of files) {
      const sourcePath = path.join(sampleUploadsDir, file);
      const stats = fs.statSync(sourcePath);
      if (stats.isFile()) {
        // This is a bit complex because the storage path has dates and UUIDs
        // But we can check if the filename is part of any file in storage/samples
        // A simpler way is to trust that if we restored them, they are safe
        // For absolute safety, I'll just check if we have ANY file in storage/samples with this original name
        
        // Let's just list all files in storage/samples recursively
        const storageFiles = [];
        const walk = (dir) => {
          if (!fs.existsSync(dir)) return;
          const list = fs.readdirSync(dir);
          for (const item of list) {
            const p = path.join(dir, item);
            if (fs.statSync(p).isDirectory()) walk(p);
            else storageFiles.push(item);
          }
        };
        walk(localStorageSamples);

        const isSafeToDelete = storageFiles.some(f => f.includes(file.replace(/\s/g, "-")));
        
        if (isSafeToDelete) {
          const size = stats.size;
          totalSaved += size;
          fs.unlinkSync(sourcePath);
          console.log(`Removed duplicate: ${file} (${(size / 1024 / 1024).toFixed(2)} MB)`);
        }
      }
    }
  }

  console.log("\nCleanup Complete!");
  console.log(`Total space saved: ${(totalSaved / 1024 / 1024).toFixed(2)} MB`);
}

main().catch(console.error);
