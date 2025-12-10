import { S3RequestPresigner } from "@aws-sdk/s3-request-presigner";
import { HttpRequest } from "@aws-sdk/protocol-http";
import { Hash } from "@aws-sdk/hash-node";
import { formatUrl } from "@aws-sdk/util-format-url";
import { S3Client } from "@aws-sdk/client-s3";
import { NextResponse } from "next/server";

const s3 = new S3Client({
  endpoint: process.env.B2_ENDPOINT,
  region: "us-west-002",
  credentials: {
    accessKeyId: process.env.B2_KEY_ID,
    secretAccessKey: process.env.B2_APP_KEY,
  },
});

export async function GET(req) {
  try {
    const { searchParams } = new URL(req.url);
    const key = searchParams.get("key");
    if (!key) throw new Error("Missing key");

    const signer = new S3RequestPresigner({ ...s3.config, sha256: Hash.bind(null, "sha256") });
    const request = new HttpRequest({
      ...s3.config,
      method: "GET",
      protocol: "https:",
      hostname: process.env.B2_ENDPOINT.replace("https://", ""),
      path: `/${process.env.B2_BUCKET}/${key}`,
    });

    const signed = await signer.presign(request, { expiresIn: 3600 });
    return NextResponse.json({ ok: true, url: formatUrl(signed) });
  } catch (e) {
    return NextResponse.json({ ok: false, error: e.message }, { status: 500 });
  }
}
