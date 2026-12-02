import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const IMAGE_EXTENSIONS = new Set([".jpg", ".jpeg", ".png", ".webp", ".gif", ".avif"]);

export async function GET() {
  const albumsRoot = path.join(process.cwd(), "public", "albums");
  const albums: Record<string, { src: string; name: string }[]> = {};

  try {
    if (!fs.existsSync(albumsRoot)) {
      return NextResponse.json({ albums });
    }

    const entries = fs.readdirSync(albumsRoot, { withFileTypes: true });
    for (const entry of entries) {
      if (!entry.isDirectory() || !/^[a-z0-9-]+$/i.test(entry.name)) {
        continue;
      }

      const folderPath = path.join(albumsRoot, entry.name);
      const files = fs
        .readdirSync(folderPath, { withFileTypes: true })
        .filter((f) => f.isFile() && IMAGE_EXTENSIONS.has(path.extname(f.name).toLowerCase()))
        .sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }));

      albums[entry.name] = files.map((f) => ({
        src: `/albums/${entry.name}/${encodeURIComponent(f.name)}`,
        name: f.name.replace(/\.[^/.]+$/, "").replace(/[-_]+/g, " "),
      }));
    }
  } catch {
    return NextResponse.json({ albums });
  }

  return NextResponse.json({ albums });
}
