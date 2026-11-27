# Design notes, PASAR MALAM

## The idea

A night market is the opposite of a library: it happens once, at
night, on a street, and it is gone by 23:15. The kit is built around
that one-night feeling: a deep indigo ground, lantern red and warm
amber, cream paper for the documents. The visual difference from the
previous kits is deliberate, especially from Tool Library's forest
green: this kit is night, not shed; lanterns, not pegboards.

## The four outputs, one file

One market file (`src/data/market.ts`) holds twelve stalls. Every
output reads it, so the email, the page, the permit and the dish card
can never disagree about a stall's number, dish, price, setup time,
power or fee.

- **Stallholder email**: the holder's own stall first, then the
  fee-due list, the night's stalls, the five market rules.
- **Market page**: a night hero with Svg lanterns (moon, string,
  three hanging lanterns, rooftops), twelve `market.StallCard`s, how
  to find it.
- **Stall permits**: one A4 page per stall, assignment, rules,
  signature line. Pages clip, never flow, so the pagination is
  explicit.
- **Dish cards**: 1080x1080, dish and price as the heroes on indigo.

## Colour and contrast

- Night ground `#1b2340`, lantern red `#e8590c`, amber `#f2a007`,
  cream paper `#fffaf0`, dark indigo ink `#232946`.
- Bright lantern orange and amber are shapes only on light paper.
  Body text is the indigo greys, all >= 4.5:1 on cream. The only
  bright text is amber on the dark night ground, where it clears
  4.5:1, and the dark lantern ink `#8a2f00` on cream.
- Status colours are text-safe darks: confirmed `#166534`, fee due
  `#92400e`.

## The LanternMark

A row of little lanterns, red and amber bodies hanging at different
heights, built from a `Row` of fixed-width `Column`s. Never a Grid
(it scatters when columns stretch), never an Svg (an Email cannot
hold one), never an image (inboxes block them). The same mark
appears in the email, the page hero caption, the permit header and
the dish card.

## The computed rule

A stall's fee status is only ever `feeStatus()` in the data file,
read from the `feePaid` flag. Nine stalls are confirmed, three owe
their fee (Es Cendol, Pisang Goreng, Ayam Geprek). The fee-due block
lists them by name and amount, with the 16:30 deadline, in both the
email and the page, computed, never typed.

## Numbers

All numbers in the README and the submission come from the actual
run (`out/checks.json`, `out/batch.json`): 12 stallholder emails, a
12-page permit PDF, 12 dish cards, gate 0 errors and 0 warnings.
