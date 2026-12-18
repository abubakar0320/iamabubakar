import { resumePdfBase64 } from "@/lib/resume";

// Serves the approved one-page CV as a direct PDF download.
// Embedded in code so it never depends on the database or settings API.
export async function GET() {
  return new Response(Buffer.from(resumePdfBase64, "base64"), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition":
        'attachment; filename="Abu-Bakar-Siddique-Resume.pdf"',
      "Cache-Control": "public, max-age=86400",
    },
  });
}
