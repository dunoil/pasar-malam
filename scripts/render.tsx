import { mkdir, readFile, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { formatDiagnostics, render } from "@hyper-elements/react";
import { renderPdf } from "@hyper-elements/react/pdf";
import { renderImage } from "@hyper-elements/react/image";
import StallholderEmail from "../templates/stallholder-email";
import MarketPage from "../templates/market-page";
import StallPermitsDocument from "../templates/stall-permits-document";
import DishCanvas from "../templates/dish-canvas";

/**
 * Render the four committed examples into out/ :
 *   stallholder-email.html + .txt | market-page.html
 *   stall-permits.html + stall-permits.pdf
 *   dish-card.html (+ dish-card.png when font files are present)
 *
 * renderPdf() and renderImage() fetch nothing: fonts go in as bytes.
 * Drop Inter WOFF files into assets/fonts/ (see assets/fonts/README.md)
 * to enable the PNG; without them the script says so, plainly.
 */
await mkdir("out", { recursive: true });

const email = await render(<StallholderEmail />);
await writeFile("out/stallholder-email.html", email.html);
await writeFile("out/stallholder-email.txt", email.text);
console.log("stallholder-email:", formatDiagnostics(email.diagnostics) || "clean");

const page = await render(<MarketPage />);
await writeFile("out/market-page.html", page.html);
console.log("market-page:", formatDiagnostics(page.diagnostics) || "clean");

const bold = "assets/fonts/Inter-Bold.woff";
const regular = "assets/fonts/Inter-Regular.woff";
const hasFonts = existsSync(bold) && existsSync(regular);
const fontFiles = hasFonts
  ? [
      { family: "Inter", src: await readFile(regular), weight: 400 as const },
      { family: "Inter", src: await readFile(bold), weight: 700 as const },
    ]
  : undefined;

const doc = <StallPermitsDocument />;
const printed = await render(doc);
await writeFile("out/stall-permits.html", printed.html);
// With no font files given, renderPdf() draws in the standard PDF fonts
// (Helvetica/Times) and warns about it in diagnostics, it never fetches.
const pdf = await renderPdf(doc, fontFiles ? { fonts: fontFiles } : undefined);
await writeFile("out/stall-permits.pdf", pdf.pdf);
console.log(
  "stall-permits: print HTML + PDF written",
  formatDiagnostics(pdf.diagnostics) || "",
);

const card = <DishCanvas />;
const cardHtml = await render(card);
await writeFile("out/dish-card.html", cardHtml.html);

if (hasFonts && fontFiles) {
  const { image, diagnostics } = await renderImage(card, {
    fonts: fontFiles,
  });
  await writeFile("out/dish-card.png", image);
  console.log("dish-card PNG:", formatDiagnostics(diagnostics) || "clean");
} else {
  console.log(
    "dish-card: HTML written. PNG skipped, add Inter WOFF files to assets/fonts/ (they are passed to renderImage() as bytes; nothing is fetched).",
  );
}
