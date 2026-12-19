import { evoguardCover } from "@/lib/evoguardCover";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  if (id !== "evoguard") return new Response("Not found", { status: 404 });
  return new Response(Buffer.from(evoguardCover, "base64"), {
    headers: {
      "Content-Type": "image/webp",
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
