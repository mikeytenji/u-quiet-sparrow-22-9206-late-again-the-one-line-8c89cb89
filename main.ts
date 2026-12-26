// Learning to Tell the Time
// A one-line entry for the make.fun late-again bounty.
// The phone chose 7 a.m. to update; the excuse writes itself,
// but the file still has to land exactly where the grader looks.
import { mkdirSync, writeFileSync } from "node:fs";
import { isAbsolute, join, resolve } from "node:path";

const LINE =
  "Sorry I'm late; my phone chose 7 a.m. to update and spent twenty minutes learning how to tell the time.";

function outputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (!fromEnv) {
    return "/output";
  }
  if (isAbsolute(fromEnv)) {
    return fromEnv;
  }
  const botDir = process.env.MAKEFUN_BOT_DIR || process.cwd();
  return resolve(botDir, fromEnv);
}

function main(): void {
  const length = [...LINE].length;
  if (length < 1 || length > 160) {
    throw new Error("line length " + length + " is outside 1-160");
  }
  // One line means one line: reject embedded line breaks before writing,
  // so entry.txt can never smuggle a second excuse past the grader.
  if (LINE.includes(String.fromCharCode(10)) || LINE.includes(String.fromCharCode(13))) {
    throw new Error("line must not contain line breaks");
  }
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, LINE + String.fromCharCode(10), "utf8");
  console.log("wrote " + target + " (" + length + " chars)");
}

main();
