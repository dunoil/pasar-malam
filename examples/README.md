# Examples, real artefacts from the demo run

Produced by `npm run render` on the market night in
`src/data/market.ts` (Pasar Malam Merdeka, Saturday 28 November
2026). Nothing here is hand-made: if it is in this folder, the
market rendered it.

- `stallholder-email.html` / `stallholder-email.txt`, the stallholder
  assignment email and its plain-text twin (the greeting shows
  `{{first_name}}` because the sample renders the template itself;
  the batch fills real names and puts each holder's own stall first).
- `market-page.html`, the public market page.
- `stall-permits.pdf`, the printed permits: one A4 page per stall,
  with its assignment, the market rules and a signature line.
- `dish-card.png`, the first stall's dish card (1080x1080).

Regenerate everything with `npm run check && npm run render`.
