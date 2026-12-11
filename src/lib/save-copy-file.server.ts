import { writeFile } from "node:fs/promises";
import { join } from "node:path";
import type { SiteCopy } from "@/lib/copy";

/** Write the published words into the project so a site publish can see the change. */
export async function saveCopyFile(copy: SiteCopy) {
  const cwd = typeof process?.cwd === "function" ? process.cwd() : "";
  if (!cwd) throw new Error("This host cannot store text changes");
  await writeFile(join(cwd, "src/content/site-copy.json"), `${JSON.stringify(copy, null, 2)}\n`, "utf8");
}
