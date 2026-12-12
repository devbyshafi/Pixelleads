// Dry run by default. This only fills missing display copy and exact geographic matches.
// Industry and audience suggestions stay editable in admin, separate from price groups.
import { PrismaClient } from "@prisma/client";
import { datasetOffer } from "../src/lib/dataset-pricing.js";
import { suggestMetadata } from "../src/lib/market.mjs";
import { publicPreview } from "../src/server/catalog/public-preview.mjs";
import assert from "node:assert/strict";

const db = new PrismaClient();
const apply = process.argv.includes("--apply");
if (apply && !["127.0.0.1","localhost","[::1]"].includes(new URL(process.env.DATABASE_URL).hostname)) throw Error("Local database required.");
try {
  const rows = await db.dataset.findMany({where:{status:"PUBLISHED"},include:{pricingTier:true,currentVersion:{select:{sampleFileId:true,columnCount:true,rowCount:true,previews:{where:{status:"READY"},orderBy:{createdAt:"desc"},take:1,select:{columns:true,status:true}}}}}});
  const updates=[];
  for(const row of rows){
    const sampleColumns=publicPreview(row.currentVersion?.previews[0])?.columns || [];
    const meta=suggestMetadata({...row,sampleColumns});
    const data={};
    if(!row.displayName) data.displayName=meta.displayName;
    if(!row.country && meta.country) data.country=meta.country;
    if(!row.description || row.description.includes("sample dataset for preview and requirements review")) data.description=meta.description;
    if(!row.pricingGroup) data.pricingGroup=datasetOffer(row).type;
    if(!Object.keys(data).length) continue;
    assert.deepEqual(datasetOffer(row),datasetOffer({...row,...data}));
    updates.push(db.dataset.update({where:{id:row.id,updatedAt:row.updatedAt},data:{...data,updatedAt:row.updatedAt}}));
  }
  if (apply && updates.length) await db.$transaction(updates);
  console.log(apply?"Updated":"Would update",updates.length,"of",rows.length,"published listings");
} finally {await db.$disconnect()}
