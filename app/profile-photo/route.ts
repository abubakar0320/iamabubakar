import { profilePhotoWebpBase64 } from "@/lib/profilePhoto";

export async function GET() {
  return new Response(Buffer.from(profilePhotoWebpBase64, "base64"), {
    headers: {
      "Content-Type": "image/webp",
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
