import { NextResponse } from "next/server";
import { readKV } from "@/lib/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

interface StoredMedia {
  contentType: string;
  base64: string;
}

const VALID_ID = /^[a-zA-Z0-9_-]{4,64}$/;

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  if (!VALID_ID.test(id)) {
    return new NextResponse("Not Found", { status: 404 });
  }

  const media = await readKV<StoredMedia | null>(
    `prodelec:media:${id}`,
    `media/${id}.json`,
    null
  );

  if (!media || !media.base64 || !media.contentType) {
    return new NextResponse("Not Found", { status: 404 });
  }

  const buffer = Buffer.from(media.base64, "base64");
  return new NextResponse(buffer, {
    status: 200,
    headers: {
      "Content-Type": media.contentType,
      "Content-Length": String(buffer.length),
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
