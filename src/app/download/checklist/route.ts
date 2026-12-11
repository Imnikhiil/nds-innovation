import { readFile } from "node:fs/promises";
import path from "node:path";
import { NextResponse, type NextRequest } from "next/server";
import { verifyDownloadToken } from "@/lib/download-token";

// PDF public/ mein nahi hai (warna koi bhi seedha link se utha leta) — content/downloads/ mein hai
// aur sirf valid token (email dene ke baad milta hai) par serve hoti hai.
export async function GET(request: NextRequest) {
  const token = request.nextUrl.searchParams.get("t");
  if (!verifyDownloadToken(token)) {
    return NextResponse.redirect(new URL("/#checklist", request.url), 302);
  }

  try {
    const file = await readFile(path.join(process.cwd(), "content", "downloads", "website-launch-checklist.pdf"));
    return new NextResponse(new Uint8Array(file), {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": 'attachment; filename="NDS-Website-Launch-Checklist.pdf"',
        "Cache-Control": "private, no-store",
        "X-Robots-Tag": "noindex",
      },
    });
  } catch (e) {
    console.error("checklist pdf read failed", e);
    return new NextResponse("File not available right now. Please message us on WhatsApp.", { status: 500 });
  }
}