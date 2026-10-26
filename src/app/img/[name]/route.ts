import { images } from "@/lib/images";

// Obrázky uložené jako base64 v kódu (src/lib/images). Při buildu se předgenerují
// jako statické odpovědi: /img/<nazev>.jpg
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return Array.from(images.keys()).map((key) => ({ name: `${key}.jpg` }));
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ name: string }> },
) {
  const { name } = await params;
  const b64 = images.get(name.replace(/\.jpg$/, ""));
  if (!b64) {
    return new Response("Not found", { status: 404 });
  }
  return new Response(new Uint8Array(Buffer.from(b64, "base64")), {
    headers: {
      "Content-Type": "image/jpeg",
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
