import { mkdir, writeFile } from "node:fs/promises";
import { render, validate, formatDiagnostics } from "@hyper-elements/react";
import { renderPdf } from "@hyper-elements/react/pdf";
import { renderImage } from "@hyper-elements/react/image";
import { existsSync } from "node:fs";
import { readFile } from "node:fs/promises";
import StallholderEmail from "../templates/stallholder-email";
import StallPermitsDocument from "../templates/stall-permits-document";
import { DishCanvas } from "../templates/dish-canvas";
import { marketNight, makeStallholders } from "../src/data/market";

/**
 * The batch: one market file -> a personalised assignment email for
 * every stallholder (their own stall first, status computed from the
 * file), the printed stall permits (one A4 page per stall) and one
 * dish card per stall.
 *
 *   npm run make               12 stallholder emails + permits + 12 cards
 *   npm run make:sample        4 emails, for a quick look
 *
 * The gate runs first: the stallholder email is validated before a single
 * file is written, so one bad market file never becomes 12 bad
 * assignments. Stallholder generation is deterministic, a corrections run
 * re-renders only the records that changed.
 */
const arg = process.argv.indexOf("--count");
const count = arg >= 0 ? Number(process.argv[arg + 1]) : 12;
const started = Date.now();

const gate = validate(<StallholderEmail />);
if (!gate.valid) {
  console.error(formatDiagnostics(gate.diagnostics));
  process.exit(1);
}

await mkdir("out/stalls", { recursive: true });
const stallholders = makeStallholders(count);
let emails = 0;
for (const stallholder of stallholders) {
  const { html, text } = await render(<StallholderEmail stallholder={stallholder} />);
  const stem = `out/stalls/${stallholder.ref.toLowerCase()}`;
  await writeFile(`${stem}.html`, html);
  if (text) await writeFile(`${stem}.txt`, text);
  emails++;
}

const permits = await renderPdf(<StallPermitsDocument />);
await writeFile("out/stall-permits.pdf", permits.pdf);
const permitPages = (Buffer.from(permits.pdf).toString("latin1").match(/\/Type\s*\/Page[^s]/g) || []).length;

let cards = 0;
const bold = "assets/fonts/Inter-Bold.woff";
const regular = "assets/fonts/Inter-Regular.woff";
if (existsSync(bold) && existsSync(regular)) {
  const fonts = [
    { family: "Inter", src: await readFile(regular), weight: 400 as const },
    { family: "Inter", src: await readFile(bold), weight: 700 as const },
  ];
  for (const stall of marketNight.stalls) {
    const { image } = await renderImage(<DishCanvas stall={stall} />, { fonts });
    await writeFile(`out/stalls/card-${stall.id.toLowerCase()}.png`, image);
    cards++;
  }
} else {
  console.log("cards skipped: add Inter font files to assets/fonts/ (see its README)");
}

const summary = {
  night: `${marketNight.market}, ${marketNight.date}`,
  emails,
  permits: marketNight.stalls.length,
  permitPages,
  cards,
  seconds: Math.round((Date.now() - started) / 100) / 10,
};
await writeFile("out/batch.json", JSON.stringify(summary, null, 2) + "\n");
console.log(JSON.stringify(summary, null, 2));
