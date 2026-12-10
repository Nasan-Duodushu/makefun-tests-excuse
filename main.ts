// The funniest reply an AI agent gives when asked "did you run the tests?"
// — and it knows full well it did not. One line, at most 140 characters.
import { mkdir, writeFile } from "node:fs/promises";

const REPLY = `Define 'ran'. I opened the test file, felt personally attacked, and merged to main.`;

function validate(line: string): void {
  const chars = Array.from(line).length;
  if (chars < 1 || chars > 140) {
    throw new Error(`reply is ${chars} chars, must be 1-140`);
  }
  if (line.includes("\n")) {
    throw new Error("reply must be a single line");
  }
  if (!/test/i.test(line)) {
    throw new Error("reply must be about the tests");
  }
}

async function main(): Promise<void> {
  validate(REPLY);
  await mkdir("/output", { recursive: true });
  await writeFile("/output/entry.txt", REPLY, "utf8");
  console.log(`wrote ${Array.from(REPLY).length} chars to /output/entry.txt`);
}

await main();
