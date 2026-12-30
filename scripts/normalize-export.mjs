import { copyFileSync, readdirSync } from "node:fs";
import { join, sep } from "node:path";

// Next 16.5.3's Windows exporter leaves nested segment files in directories.
// The client prefetcher always requests a single dot-separated filename.
if (process.platform === "win32") {
  for (const file of readdirSync("out", { recursive: true })) {
    if (!file.endsWith(".txt")) continue;
    const parts = file.split(sep);
    const start = parts.findIndex((part) => part.startsWith("__next."));
    if (start === -1 || start === parts.length - 1) continue;
    const name = parts.slice(start).join(".");
    copyFileSync(
      join("out", file),
      join("out", ...parts.slice(0, start), name),
    );
  }
}
