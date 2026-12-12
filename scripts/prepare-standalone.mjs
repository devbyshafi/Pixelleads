import { cp, readdir, realpath, unlink } from "node:fs/promises";
import path from "node:path";

const root = await realpath(process.cwd());
const output = path.join(root, ".next", "standalone");
if (await realpath(output) !== output) throw new Error("Unexpected standalone output path.");

// Next copies these separately from file tracing. Supply settings at runtime.
for (const entry of await readdir(output, { withFileTypes: true })) {
  if (entry.isFile() && /^\.env(?:\.|$)/.test(entry.name)) {
    await unlink(path.join(output, entry.name));
  }
}

const forbidden = ["codex-chat-history", ".archive", ".design", "db", "storage", "storage-dev", "backups", "tests"];
const entries = await readdir(output);
if (forbidden.some((entry) => entries.includes(entry))) {
  throw new Error("Local data was traced into the standalone output. Check outputFileTracingExcludes.");
}

// The container already copies static assets in the web stage.
if (process.env.PIXELLEADS_CONTAINER_BUILD !== "1") {
  await cp(".next/static", path.join(output, ".next", "static"), { recursive: true });
  await cp("public", path.join(output, "public"), {
    recursive: true,
    filter: (source) => path.resolve(source) !== path.join(root, "public", "uploads"),
  });
}
