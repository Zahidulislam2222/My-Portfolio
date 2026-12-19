import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";

/**
 * Patterns for client names that public text must never contain. They live in the gitignored
 * memory/ folder because this repository is public; without the file those checks pass with a warning.
 */
const file = resolve(process.cwd(), "memory/private-names.json");
const patterns: Record<string, string> = existsSync(file) ? JSON.parse(readFileSync(file, "utf8")) : {};
if (!existsSync(file)) console.warn("memory/private-names.json is missing: private-name checks are not run.");

export const privateName = (key: string) => {
  if (existsSync(file) && !patterns[key]) throw new Error(`memory/private-names.json has no "${key}" entry`);
  return new RegExp(patterns[key] ?? "(?!)", "i");
};
