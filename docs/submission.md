# Competition submission, PASAR MALAM — POSTED 28 Nov 2026 as Discussion #386: https://github.com/hyper-elements/hyper-elements/discussions/386

Target: GitHub Discussions, **Challenge Submissions** in `hyper-elements/hyper-elements`
Repository: https://github.com/dunoil/pasar-malam
All numbers below come from the actual run on 27 Nov 2026 (`out/checks.json`, `out/batch.json`).

---

### Which challenge are you entering?
Hyper Elements Template Challenge (November 2026)

### Project name
PASAR MALAM: Twelve stalls, one lantern-lit night, an Indonesian night-market kit (stallholder email, market page, printed stall-permit PDF, dish cards from one market file)

### Project description

One market file in → **12 personalised stallholder emails, a 12-page stall-permit PDF, a public market page and 12 dish cards** out, from one theme and one set of shared components.

A night market runs on trust and on times. If the email says the sate stall sets up at 15:30 and the permit on the market office counter says 16:00, the grill is cold when the lanterns go on and the first visitor walks past an empty pitch. This kit makes disagreement impossible by construction, and its central rule is a market rule: **a stall's fee status is computed, never typed**. `feeStatus()` reads each stall's feePaid flag in the file, so no output anywhere can call a stall "confirmed" that the file knows still owes its pitch fee. Nine stalls are confirmed, three still owe theirs (Es Cendol, Pisang Goreng, Ayam Geprek), and the fee-due block names them, with the 16:30 deadline, in both the email and the page. The market charges no late fee on top of the pitch fee, so the block is a nudge with a deadline, not a bill, and that is written into the copy, not just the design.

- **Stallholder email** (`Email` → `render()`), each holder's own stall first (stall number, signature dish, setup time, power allocation, pitch fee, computed status), the fee-due list, the night's stalls, and the five market rules. No Svg, no remote images: the LanternMark (a row of little lanterns, red and amber bodies hanging at different heights, like the string lights over the street) is a `Row` of fixed-width `Column`s, so the email survives image-blocking inboxes. `MergeTag` greeting; plain-text twin from the same render.
- **Market page** (`Page` → `render()`), a deep-indigo hero with real `Svg` lantern art (moon, hanging lanterns, rooftops, allowed here, forbidden in the email), every stall as a typed `market.StallCard`, and how to find the market where everyone can read it. No client-side JavaScript.
- **Stall permits** (`Document` → `renderPdf()`), one A4 permit per stall, printed for the market office: the stall's facts, its assignment, the market rules and a signature line. Document pages clip, never flow, so each stall gets its own page, twelve stalls, twelve pages, verified from the real PDF bytes. No browser makes this PDF.
- **Dish cards** (`Canvas` → `renderImage()`), 1080x1080 PNGs, one per stall, the signature dish and its price in rupiah as the heroes on a deep indigo ground. Server-rendered; fonts in as bytes; nothing fetched.

**Measured on the demo run (27 Nov 2026):** 12 stallholder emails · 12 stall permits in one 12-page PDF · 12 dish cards · **gate: 0 errors, 0 warnings** · full batch in **9.2s**.

**Corrections pass:** stallholder generation is deterministic (no clock, no randomness), one holder per stall in stall order, so fixing one record re-renders only that record, the other 11 emails are byte-identical.

### Public GitHub repository URL
https://github.com/dunoil/pasar-malam

### How did you use Hyper Elements?

- **One `defineTheme()`** carries all four roots, deep indigo night, lantern red, warm amber, cream, named `card`/`stamp`/`mono` styles, Button variants, per-format overrides. The theme carries no `mobile` blocks on purpose, phone styles are an error in a Document or a Canvas.
- **Shared components across roots** (`Wordmark`, `LanternMark`, `NightLine`, `StallFacts`, `FeeDueBlock`, `StallTable`) are why the emailed stall and the printed stall are the same stall.
- **Each root plays to its medium.** The Page gets full `Svg` lantern art; the Email, which cannot hold an Svg, gets the LanternMark as layout instead, the same information, drawn the way each medium allows.
- **A custom element with `defineElement()`**: `market.StallCard` with typed props (`prop.text`, `prop.number`, `prop.choice`). A mistyped price is a diagnostic with a path, before anything renders.
- **`validate()` as a gate, not a linter.** The batch validates before writing a single file. `out/checks.json` makes the verdict a file instead of a claim.
- **Token scopes for the dark grounds**: the Page hero and the Canvas card invert via `tokens` on a Section/Column, the theme itself never changes.
- **`@hyper-elements/email-clients`** for client proof (`npm run clients`): 5 previews of the email as classic Outlook, Gmail and Apple Mail draw it; screenshots in `docs/`.
- **CLI-ready**: `npx hyper-elements check templates/` reports **4 templates: 0 errors, 0 warnings, 0 skipped** (verified 27 Nov 2026).
- **Written for agents too** (`AGENTS.md`): twelve invariants an agent must not break, including "a stall's fee status is only ever the `feeStatus()` computation" and "Document pages clip, never flow".

**Run it:** `npm install && npm run check && npm run render && npm run make` (12 emails) · `npm run make:sample` (4) · `npm run clients`. Node 20+. `examples/` holds one artefact of each kind. Pasar Malam Merdeka is fictional; its stalls and holders are sample data.

### Live preview URL (optional)
No hosted preview. `examples/` in the repository contains the stallholder email (HTML + plain text), the market page, the stall permits as a PDF and the first stall's dish card PNG, all from the demo run, and `docs/` holds screenshots of every output, including the email as Outlook and Gmail render it.

### Submission confirmation
- [x] I have starred the Hyper Elements repository. (Starred 18 Nov 2026; same account.)
- [x] My repository is public and contains the complete source code and required README.
- [x] My submission meets the requirements of the selected challenge.
