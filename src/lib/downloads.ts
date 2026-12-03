import fs from "node:fs";
import path from "node:path";

const DOWNLOADS_DIR = path.join(process.cwd(), "public", "downloads");

/**
 * Returns the exact list of PDF filenames currently present in /public/downloads.
 * Used by Server Components to determine which Download Center items can be served
 * directly as static PDFs vs. requested via email.
 */
export function getAvailablePdfFilenames(): string[] {
  try {
    if (!fs.existsSync(DOWNLOADS_DIR)) {
      return [];
    }
    return fs
      .readdirSync(DOWNLOADS_DIR, { withFileTypes: true })
      .filter((entry) => entry.isFile() && entry.name.toLowerCase().endsWith(".pdf"))
      .map((entry) => entry.name);
  } catch {
    return [];
  }
}
