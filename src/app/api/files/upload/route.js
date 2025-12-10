export const runtime = "nodejs";

import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";
import { NextResponse } from "next/server";
import { randomUUID } from "crypto";
import mime from "mime-types";

const s3 = new S3Client({
  endpoint: process.env.B2_ENDPOINT,
  region: "us-west-002",
  credentials: {
    accessKeyId: process.env.B2_KEY_ID,
    secretAccessKey: process.env.B2_APP_KEY,
  },
});

export async function POST(req) {
  try {
    const formData = await req.formData();
    const file = formData.get("file");
    if (!file || typeof file === "string") {
      return NextResponse.json({ ok: false, error: "Missing file" }, { status: 400 });
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    const ext = file.name.split(".").pop();
    const key = `datasets/${randomUUID()}.${ext}`;
    const type = mime.lookup(ext) || "application/octet-stream";

    const cmd = new PutObjectCommand({
      Bucket: process.env.B2_BUCKET,
      Key: key,
      Body: buffer,
      ContentType: type,
    });
    await s3.send(cmd);

    const publicUrl = `${process.env.B2_ENDPOINT}/${process.env.B2_BUCKET}/${key}`;
    return NextResponse.json({ ok: true, key, url: publicUrl });
  } catch (err) {
    console.error("B2 upload error:", err);
    return NextResponse.json({ ok: false, error: err.message }, { status: 500 });
  }
}
