import fs from "fs";

// Late Again: one believable excuse, one sentence, under 140 characters.
// Revision: eleven floors makes it specific; the punch stays last.
const line =
  "Sorry I'm late — I left early, then the elevator stopped at all eleven floors to let absolutely nobody on or off.";

process.umask(0o022);
const outDir = process.env.OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true, mode: 0o755 });
const outFile = outDir + "/entry.txt";
fs.writeFileSync(outFile, line + "\n", "utf8");
fs.chmodSync(outFile, 0o644);
