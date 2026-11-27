Templates use Hyper Elements (@hyper-elements/react).
If it isn't installed, install it with react and react-dom.
Before writing a template, read node_modules/@hyper-elements/react/GUIDE.md.

Validate every template, fix errors, review warnings, and inspect outline() before rendering.

# PASAR MALAM invariants, do not break these

1. ONE source of truth. All content comes from src/data/market.ts.
   Never hard-code stall, dish, fee or holder data inside a template.
2. ONE theme. All styling tokens live in src/theme.ts (defineTheme).
   Templates refer to tokens with token("..."); they do not invent palettes.
3. The LanternMark is a Row of fixed-width Columns, never a Grid, never
   an Svg and never an Image. An Email cannot hold an Svg; the mark
   must survive image-blocking inboxes. A Grid mark scatters when its
   columns stretch, the mark is a Row with an explicit width.
4. No Svg in templates/stallholder-email.tsx. No remote images in the email at all.
5. No margins anywhere. Space between blocks is the parent's gap;
   space inside a box is its padding. Roots take no padding.
6. Styles go in style={{ }}, never as props. A root's width is a prop.
7. Lantern orange #e8590c and amber #f2a007 are for shapes; lantern ink
   #8a2f00 is for text on light paper. Never set body text in bright
   lantern orange, contrast fails on cream. Text ink is the indigo
   greys (>= 4.5:1 on cream). Status colours are dark green/amber/red,
   text-safe. On the night ground, text is cream and soft lavender,
   amber is bright enough for an eyebrow there.
8. A stall's fee status is ONLY ever the feeStatus() computation in
   the data file (feePaid flag). Never write a status by hand anywhere.
9. Every template default-exports its component and sets PreviewProps,
   so `npx hyper-elements check templates/` keeps working.
10. The gate runs first. scripts/check.tsx (or the gate inside
    make-market.tsx) must pass before any batch render. Never delete
    the gate to make a run pass.
11. Stall data is deterministic. No Date.now(), no Math.random()
    in src/data/market.ts, a corrections run must re-render only
    changed records. (Date.now() in the batch script only times the run.)
12. Document pages clip, never flow. Paginate explicitly: one stall per
    Document.Page, and verify the PDF page count from the real bytes.
