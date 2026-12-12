// Local Windows development uses the PostgreSQL tools in WSL. Ubuntu can run this directly.
import { spawn } from "node:child_process";
import { mkdir, stat, rename, writeFile } from "node:fs/promises";
import { homedir } from "node:os";
import path from "node:path";
import { randomUUID } from "node:crypto";

const windows = process.platform === "win32";
const uri = new URL(process.env.DATABASE_URL);
if (!["localhost","127.0.0.1","[::1]"].includes(uri.hostname)) throw Error("This local backup command requires a loopback database.");
const dir = process.env.PIXELLEADS_BACKUP_DIR || path.join(homedir(), "Pixelleads Backups");
const day = new Intl.DateTimeFormat("sv-SE",{timeZone:"Asia/Dhaka"}).format(new Date());
const marker = path.join(dir, day + ".verified.json");
const env = {
  PGHOST: uri.hostname, PGPORT: uri.port || "5432", PGUSER: decodeURIComponent(uri.username),
  PGDATABASE: decodeURIComponent(uri.pathname.slice(1)), PGPASSWORD: decodeURIComponent(uri.password),
  PGCONNECT_TIMEOUT: "8"
};

function run(args, vars = {}) {
  const [bin, ...rest] = windows ? ["wsl.exe","-e",...args] : args;
  return new Promise((resolve,reject)=>{
    const child = spawn(bin,rest,{windowsHide:true,env:{ ...process.env, ...vars, WSLENV:Object.keys(vars).join(":") }});
    const out = [];
    child.stdout.on("data", b=>out.push(b));
    child.stderr.resume();
    child.on("error",reject);
    child.on("close",code=>code ? reject(Error(args[0]+" failed with exit "+code)) : resolve(Buffer.concat(out).toString().trim()));
  });
}
async function main(){
  await mkdir(dir,{recursive:true,mode:0o700});
  if (process.argv.includes("--daily") && await stat(marker).catch(()=>null)) {
    const {readFile}=await import("node:fs/promises");
    const record=JSON.parse(await readFile(marker,"utf8"));
    if(record.base && (await stat(path.join(dir,path.basename(record.base))).catch(()=>null))?.size===record.bytes) return;
  }
  const base = "pixelleads-"+day+"-"+randomUUID().slice(0,8)+".dump";
  const file = path.join(dir,base);
  const temporary = file + ".partial";
  const target = windows ? await run(["wslpath","-u",temporary]) : temporary;
  await run(["pg_dump","-Fc","--no-owner","--no-acl","--no-password","-f",target],env);
  // pg_virtualenv creates an isolated temporary cluster, then drops only that cluster.
  const report = await run(["pg_virtualenv","-t","sh","-ec",
    'pg_restore --exit-on-error --no-owner --no-privileges --dbname=postgres "$1"; psql -X -d postgres -At -v ON_ERROR_STOP=1 -c \'SELECT count(*) FROM "Dataset"; SELECT count(*) FROM "Order";\'',
    "restore",target]);
  const counts=report.split(/\r?\n/).filter(v=>/^\d+$/.test(v));
  if(counts.length<2) throw Error("Restore verification did not return both counts");
  await rename(temporary,file);
  const result={base,verifiedAt:new Date().toISOString(),bytes:(await stat(file)).size,listed: Number(counts[0]),orders:Number(counts[1])};
  await writeFile(marker,JSON.stringify(result)+"\n",{mode:0o600});
  console.log("Verified a separate database restore:",file,result.listed,"datasets");
}
await main();
