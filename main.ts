// The fridge, texting at 3am. It keeps receipts, and the hum is its typing indicator.
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const appliance = {
  outDir: process.env.MAKEFUN_OUTPUT_DIR ?? "/output",
  cap: 160,
  message:
    "2:47 you opened me, stared at the rice like it owed you money, and left. I kept the light on anyway. Some of us commit.",
};

function validate(candidate: string, cap: number): string {
  const trimmed = candidate.trim();
  if (!trimmed) throw new Error("message must not be empty");
  if (/[\r\n]/.test(trimmed)) throw new Error("message must stay on one line");
  if ([...trimmed].length > cap) throw new Error(`message exceeds ${cap} characters`);
  return trimmed;
}

async function sendText(): Promise<void> {
  const text = validate(appliance.message, appliance.cap);
  await mkdir(appliance.outDir, { recursive: true });
  await writeFile(join(appliance.outDir, "entry.txt"), `${text}\n`, "utf8");
}

await sendText();
