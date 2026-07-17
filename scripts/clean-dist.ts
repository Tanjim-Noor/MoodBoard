import { readdir, rm } from "node:fs/promises";
import { resolve } from "node:path";

const dist = resolve("dist");

async function emptyLockedDirectory(directory: string) {
  let entries;
  try {
    entries = await readdir(directory, { withFileTypes: true });
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return;
    throw error;
  }
  for (const entry of entries) {
    const target = resolve(directory, entry.name);
    try {
      await rm(target, { recursive: true, force: true });
    } catch (error) {
      const code = (error as NodeJS.ErrnoException).code;
      if (code === "ENOENT") continue;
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
