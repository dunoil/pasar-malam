import { defineTheme } from "@hyper-elements/react";

/**
 * PASAR MALAM theme: "lantern-lit night": deep indigo night,
 * lantern red and warm amber, cream paper.
 *
 * One theme serves all four roots, so it carries NO `mobile` blocks
 * (phone styles are an error in a Document or a Canvas); Email and
 * Page templates set their own phone styles.
 *
 * Lantern orange #e8590c and amber #f2a007 are shape colours only on
 * light paper, they never set body text there. Text ink is the dark
 * indigo greys, all >= 4.5:1 on the cream paper. Status colours are
 * dark enough to be text: confirmed green #166534, fee due amber
 * #92400e, cancelled red #991b1b. On the dark night ground, text is
 * cream #f6efe3 and soft lavender #c7cbe0, and amber #f2a007 is bright
 * enough to be an eyebrow there.
 */
export const marketTheme = defineTheme({
  colors: {
    background: "#f6efe3",
    paper: "#fffaf0",
    foreground: "#232946",
    muted: "#5b5f7a",
    primary: "#a31621",
    primaryForeground: "#ffffff",
    border: "#d9c9a8",
    lantern: "#e8590c",
    lanternInk: "#8a2f00",
    amber: "#f2a007",
    night: "#1b2340",
    nightSoft: "#2a3554",
    cream: "#f6efe3",
    confirmed: "#166534",
    feeDue: "#92400e",
    cancelled: "#991b1b",
  },
  spacing: { xs: 4, sm: 8, md: 16, lg: 28, xl: 44 },
  fontSizes: { sm: 12, md: 15, lg: 19, xl: 30 },
  lineHeights: { tight: 1.25, normal: 1.55 },
  fonts: {
    body: "Inter, Helvetica, Arial, sans-serif",
    heading: "Inter, Helvetica, Arial, sans-serif",
    mono: "'Cascadia Code', Consolas, 'Courier New', monospace",
  },
  radii: { sm: 4, md: 8 },
  elements: {
    Heading: {
      fontFamily: "Inter, Helvetica, Arial, sans-serif",
      fontWeight: 700,
      letterSpacing: -0.3,
      by: {
        level: {
          1: { fontSize: 34 },
          2: { fontSize: 23 },
          3: { fontSize: 16 },
        },
      },
    },
    Text: { fontSize: 15, lineHeight: 1.55 },
    Button: {
      backgroundColor: "#a31621",
      fontWeight: 700,
      padding: [12, 22],
      borderRadius: 6,
      hover: { backgroundColor: "#7d1019" },
      variants: {
        secondary: {
          backgroundColor: "#fffaf0",
          color: "#232946",
          border: { width: 1, style: "solid", color: "#232946" },
          hover: { backgroundColor: "#f6efe3" },
        },
        small: { fontSize: 13, padding: [8, 14] },
      },
    },
    Table: { border: { bottom: "1px solid #d9c9a8" } },
    TableCell: { padding: [10, 8], fontSize: 13 },
  },
  styles: {
    card: {
      backgroundColor: "#fffaf0",
      padding: 28,
      gap: 16,
      borderRadius: 8,
      border: { width: 1, style: "solid", color: "#d9c9a8" },
    },
    quiet: { color: "#5b5f7a", fontSize: 12 },
    eyebrow: {
      color: "#a31621",
      fontSize: 11,
      fontWeight: 700,
      letterSpacing: 2,
      textTransform: "uppercase",
    },
    stamp: {
      fontFamily: "'Cascadia Code', Consolas, 'Courier New', monospace",
      fontSize: 12,
      fontWeight: 700,
      letterSpacing: 1,
      padding: [5, 10],
      border: { width: 1, style: "dashed", color: "#a31621" },
      borderRadius: 4,
    },
    mono: {
      fontFamily: "'Cascadia Code', Consolas, 'Courier New', monospace",
      fontSize: 13,
    },
    lanternRule: {
      backgroundColor: "#e8590c",
      height: 3,
      borderRadius: 2,
    },
    nightRule: {
      backgroundColor: "#1b2340",
      height: 3,
      borderRadius: 2,
    },
  },
  formats: {
    email: { elements: { Button: { borderRadius: 2 } } },
    document: {
      styles: { quiet: { fontSize: 10 } },
      elements: {
        Text: { fontSize: 11, lineHeight: 1.45 },
        Heading: { fontFamily: "Inter, Helvetica, Arial, sans-serif" },
      },
    },
    canvas: {
      elements: {
        Heading: { fontFamily: "Inter, Helvetica, Arial, sans-serif" },
        Text: { fontFamily: "Inter, Helvetica, Arial, sans-serif" },
      },
    },
  },
});

declare module "@hyper-elements/react" {
  interface Register {
    theme: typeof marketTheme;
  }
}
