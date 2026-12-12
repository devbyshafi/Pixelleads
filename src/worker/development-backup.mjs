import { spawn } from "node:child_process";
import { reportIssue } from "../server/monitor.mjs";

// Use the existing local worker lifetime, without installing a Windows service or a task.
export function scheduleDevelopmentBackup() {
  const db = new URL(process.env.DATABASE_URL);
  if(process.platform !== "win32" || process.env.PIXELLEADS_LOCAL_BACKUP==="off" ||
    !["127.0.0.1","localhost"].includes(db.hostname) || db.pathname!=="/pixelleads_pc_dev" ||
    (db.searchParams.get("schema") || "public")!=="public") return;
  let busy=false;
  function check(){
    if(busy) return;
    busy=true;
    const job=spawn(process.execPath,["scripts/backup-verified.mjs","--daily"],{windowsHide:true,stdio:"inherit"});
    job.on("error",()=>console.warn("Unable to start development backup"));
    job.on("close",code=>{
      busy=false;
      if(code!==0)reportIssue("/admin","backup").catch(()=>{});
    });
  }
  check();
  setInterval(check,3600000).unref();
}
