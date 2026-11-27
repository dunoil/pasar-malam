# PASAR MALAM: Twelve stalls, one lantern-lit night

A Hyper Elements template kit for a fictional Indonesian night market.
**One market file** (`src/data/market.ts`), twelve stalls, each
with its holder, its signature dish, its price in rupiah, its pitch
fee, its power allocation and its setup time, renders everything the
market publishes that night: the stallholder emails, the public
market page, the printed stall permits as a real PDF, and the dish
cards, from **one theme** and **one set of shared components**.

![PASAR MALAM overview, the same market night as a stallholder email, a market page, a stall permit and a dish card](docs/overview.png)

*Every screenshot in this README is a photograph of a real render
(`npm run render` + `npm run shots`): if it is pictured, it was rendered.*

**Measured on the demo run (27 Nov 2026):** one market file → **12
personalised stallholder emails** (each holder's own stall first,
status computed from the file), a **12-page stall-permit PDF** (one A4
permit per stall, with its assignment, the market rules and a
signature line), **12 dish cards** (one per stall), gate at **0
errors, 0 warnings**, batch in **9.2s**. Reproduce it: `npm run check
&& npm run make`, then read `out/checks.json` and `out/batch.json`.

| The stallholder email (600px) | The market page (desktop) | The market page (mobile) |
|---|---|---|
| ![Stallholder email](docs/email.png) | ![Market page, desktop](docs/page-desktop.png) | ![Market page, mobile](docs/page-mobile.png) |

| The stall permit (A4) | The email in Outlook | The email in Gmail |
|---|---|---|
| ![Stall permit](docs/stall-permit.png) | ![Stallholder email as classic Outlook draws it](docs/email-outlook.png) | ![Stallholder email as Gmail draws it](docs/email-gmail.png) |

The first stall's dish card is in
[`examples/dish-card.png`](examples/dish-card.png).

## Why one market file?

A night market runs on trust and on times. If the email says the sate
stall sets up at 15:30 and the permit on the market office counter
says 16:00, the grill is cold when the lanterns go on and the first
visitor walks past an empty pitch. This kit makes disagreement
impossible by construction: the email, the page, the permit and the
cards are four roots over one data file. And the kit's central rule
is a market rule:

> **A stall's fee status is computed, never typed.**

`feeStatus()` reads each stall's feePaid flag in the file, so no
output anywhere can call a stall "confirmed" that the file knows
still owes its pitch fee. The market charges no late fee on top of
the pitch fee, so the fee-due block is a nudge with a deadline, not
a bill, and that is written into the copy, not just the design. The
**LanternMark** (a row of little lanterns, red and amber bodies
hanging at different heights, like the string lights over the street)
is built from a `Row` of fixed-width `Column`s, so the same mark
survives an image-blocking inbox, a printed permit and a social card.

## The four outputs

| Output | Root | Script | What it is |
|---|---|---|---|
| Stallholder email | `Email` → `render()` | `templates/stallholder-email.tsx` | Per-holder: their own stall first (number, dish, setup time, power, pitch fee, status), the fee-due list, the night's stalls, the market rules, MergeTag greeting, plain-text twin |
| Market page | `Page` → `render()` | `templates/market-page.tsx` | Night hero with Svg lantern art, every stall as a typed `market.StallCard`, how to find it, no client-side JavaScript |
| Stall permits | `Document` → `renderPdf()` | `templates/stall-permits-document.tsx` | One A4 permit per stall to pin at the market office: facts, its assignment, the market rules, a signature line |
| Dish cards | `Canvas` → `renderImage()` | `templates/dish-canvas.tsx` | 1080x1080 PNGs, one per stall, the signature dish and its price as the heroes, on a deep indigo ground |

## Run it

```bash
npm install
npm run check        # validate() gate: core + lint + email-clients -> out/checks.json
npm run render       # one of each output -> out/
npm run clients      # the email as Outlook / Gmail / Apple Mail draw it -> out/clients/
npm run make         # the batch: 12 emails + permits PDF + 12 cards
npm run make:sample  # same, 4 emails
npm run shots        # screenshots of the real renders -> docs/
npx hyper-elements check templates/   # 4 templates: 0 errors, 0 warnings, 0 skipped
```

Node 20+. The PDF and PNG steps take their fonts as files, see
`assets/fonts/README.md`. Without them the HTML still renders and the
scripts say exactly what is missing; nothing is ever fetched.

## How Hyper Elements is used

- **One `defineTheme()`** for all four roots: deep indigo night,
  lantern red, warm amber, cream, named `card` / `stamp` / `mono` /
  `lanternRule` / `nightRule` styles, Button variants, per-format
  overrides. No `mobile` blocks in the theme, phone styles are an
  error in a Document or a Canvas.
- **Shared components across roots** (`Wordmark`, `LanternMark`,
  `NightLine`, `StallFacts`, `FeeDueBlock`, `StallTable`), the emailed
  stall and the printed stall are the same stall.
- **Each root plays to its medium.** The Page gets full `Svg`
  lantern art; the Email, which cannot hold an Svg, gets the
  LanternMark as layout instead.
- **A custom element with `defineElement()`**: `market.StallCard`,
  typed props via `prop.text` / `prop.number` / `prop.choice`. A
  mistyped price is a diagnostic with a path, before anything renders.
- **`validate()` as a gate**: the batch validates before writing a
  single file; `out/checks.json` makes the verdict an artefact.
- **Token scopes for the dark grounds**: the Page hero and the Canvas
  card invert via `tokens` on a Section/Column.
- **Deterministic batch**: stallholder generation uses no clock and no
  randomness, one holder per stall in stall order, so a corrections
  run re-renders only changed records.

## Structure

```
src/theme.ts                  the one theme
src/data/market.ts            the one market file (+ stallholders)
src/components/shared.tsx     components shared by all four outputs
src/components/stall-card.tsx market.StallCard (defineElement)
templates/                    one default-exported component per output
scripts/                      check / render / clients / make / shots
examples/                     one real artefact of each kind
docs/                         design notes, screenshots
AGENTS.md                     twelve invariants an agent must not break
```

## Data & privacy

Pasar Malam Merdeka is a fictional market; its stalls, holders and
figures are sample data generated in this repository. All holders are
fictional. No network calls, no credentials, no paid services.

## License

MIT, see `LICENSE`.
