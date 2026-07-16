import { readdir, rm } from "node:fs/promises";
import { resolve } from "node:path";

const dist = resolve("dist");

async function emptyLockedDirectory(directory: string) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const target = resolve(directory, entry.name);
    try {
      await rm(target, { recursive: true, force: true });
    } catch (error) {
      const code = (error as NodeJS.ErrnoException).code;
      if (!entry.isDirectory() || (code !== "EBUSY" && code !== "EPERM")) throw error;
      await emptyLockedDirectory(target);
    }
  }
}

try {
  await rm(dist, { recursive: true, force: true });
} catch (error) {
  if ((error as NodeJS.ErrnoException).code !== "EBUSY") throw error;
  // Windows can hold an empty output directory open when an editor terminal used it as cwd.
  // Empty every child so Vite never reuses stale artifacts, then leave only locked shells in place.
  await emptyLockedDirectory(dist);
}
