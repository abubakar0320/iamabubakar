import { logoWebpBase64 } from "@/lib/logo";

export async function GET() {
  return new Response(Buffer.from(logoWebpBase64, "base64"), {
    headers: {
      "Content-Type": "image/webp",
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
