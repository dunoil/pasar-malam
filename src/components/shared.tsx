import {
  Column,
  Row,
  Span,
  Table,
  TableCell,
  TableRow,
  Text,
  token,
} from "@hyper-elements/react";
import type { MarketNight, Stall } from "../data/market";
import {
  confirmedCount,
  feeStatus,
  formatIDR,
  totalFees,
} from "../data/market";

/**
 * Shared components, plain functions returning elements, used under
 * several roots, which is exactly why the stallholder email, the
 * public page and the printed permit can never disagree about a stall.
 */

/**
 * The LanternMark: a row of little lanterns, red and amber bodies
 * hanging at different heights, like the string lights over the
 * street. Built from a Row of fixed-width Columns, never a Grid,
 * never an Svg, never an image: an Email cannot hold an Svg and
 * inboxes block images. A Grid mark scatters when its columns
 * stretch; this Row carries an explicit width.
 */
export function LanternMark({ size = 1 }: { size?: number }) {
  const lanterns = [0, 1, 2, 3, 4, 5];
  const heights = [22, 30, 18, 26, 20, 28];
  const width = lanterns.length * (16 * size + 2);
  return (
    <Row
      style={{ gap: 2 * size, width, alignItems: "start" }}
      stackOnMobile={false}
    >
      {lanterns.map((i) => (
        <Column
          key={i}
          style={{ gap: 0, width: 16 * size, alignItems: "center" }}
        >
          <Column
            style={{
              backgroundColor: "#5b5f7a",
              width: 2 * size,
              height: 8 * size,
            }}
          />
          <Column
            style={{
              backgroundColor: i % 2 === 0 ? "#e8590c" : "#f2a007",
              width: 14 * size,
              height: heights[i] * size,
              borderRadius: 7 * size,
            }}
          />
          <Column
            style={{
              backgroundColor: "#a31621",
              width: 8 * size,
              height: 3 * size,
              borderRadius: 1,
            }}
          />
        </Column>
      ))}
    </Row>
  );
}

export function Wordmark({ night }: { night: MarketNight }) {
  return (
    <Row style={{ gap: 12, alignItems: "center" }} stackOnMobile={false}>
      <LanternMark />
      <Column style={{ gap: 0 }}>
        <Text style={{ fontWeight: 700, fontSize: 17, letterSpacing: 1 }}>
          PASAR MALAM MERDEKA
        </Text>
        <Text style={{ apply: ["quiet"] }}>
          {night.street} · {night.date}
        </Text>
      </Column>
    </Row>
  );
}

export function Eyebrow({ children }: { children: string }) {
  return <Text style={{ apply: ["eyebrow"] }}>{children}</Text>;
}

/** The night at a glance, as a mono line. Counts are computed, never typed. */
export function NightLine({ night }: { night: MarketNight }) {
  const due = night.stalls.length - confirmedCount(night);
  return (
    <Text style={{ apply: ["mono"], color: token("colors.muted") }}>
      {`${night.stalls.length} stalls · ${confirmedCount(night)} confirmed · ${due} fees due · ${formatIDR(totalFees(night))} in pitch fees`}
    </Text>
  );
}

/** One holder's own stall, first in the email: number, dish, setup, power, fee. */
export function StallFacts({
  night,
  stall,
}: {
  night: MarketNight;
  stall: Stall;
}) {
  const status = feeStatus(stall);
  const statusColor = status === "confirmed" ? "#166534" : "#92400e";
  return (
    <Column
      style={{
        gap: 6,
        padding: 16,
        backgroundColor: "#f6efe3",
        border: { width: 1, style: "solid", color: "#d9c9a8" },
        borderRadius: 8,
      }}
    >
      <Text style={{ fontWeight: 700 }}>
        Your stall: {stall.stallName} (Stall {stall.number}, {stall.id})
      </Text>
      <Text style={{ fontSize: 14 }}>
        Signature dish: {stall.dish}, {formatIDR(stall.price)} · setup by{" "}
        {stall.setup} · {stall.power} W power · pitch fee{" "}
        {formatIDR(stall.fee)} ·{" "}
        <Span style={{ color: statusColor, fontWeight: 700 }}>
          {status.toUpperCase()}
        </Span>
      </Text>
      <Text style={{ fontSize: 14 }}>{stall.note}</Text>
      <Text style={{ fontSize: 14 }}>
        {status === "confirmed"
          ? "Your pitch fee is paid. Bring this email, or the printed permit, to the market office and your stall is yours."
          : "Your pitch fee is still due. Pay it at the market office before 16:30 on the night, or the stall goes to the waiting list."}
      </Text>
    </Column>
  );
}

/** The stalls whose fees are still due, called out on their own, email and page. */
export function FeeDueBlock({ night }: { night: MarketNight }) {
  const due = night.stalls.filter((s) => feeStatus(s) === "fee due");
  if (due.length === 0) return null;
  return (
    <Column
      style={{
        gap: 10,
        padding: 18,
        backgroundColor: "#fdf0e8",
        border: { width: 1, style: "solid", color: "#92400e" },
        borderRadius: 8,
      }}
    >
      <Text style={{ fontWeight: 700, color: "#92400e" }}>
        Fees due: {due.length} stalls, pay before 16:30 or the stall goes
        to the waiting list
      </Text>
      {due.map((stall) => (
        <Text key={stall.id} style={{ fontSize: 14 }}>
          <Span style={{ fontWeight: 700 }}>
            Stall {stall.number}, {stall.stallName}, {stall.holder},{" "}
            {formatIDR(stall.fee)}.
          </Span>{" "}
          {stall.dish}, {formatIDR(stall.price)}.
        </Text>
      ))}
      <Text style={{ fontSize: 14 }}>
        The market charges no late fee on top of the pitch fee. A stall
        whose fee is due trades on a promise, and promises end at 16:30.
      </Text>
    </Column>
  );
}

/** Every stall as a table, email and document. Cells hold text/Spans. */
export function StallTable({ night }: { night: MarketNight }) {
  return (
    <Table>
      <TableRow header>
        <TableCell>
          <Span style={{ fontWeight: 700 }}>Stall</Span>
        </TableCell>
        <TableCell>
          <Span style={{ fontWeight: 700 }}>Dish</Span>
        </TableCell>
        <TableCell>
          <Span style={{ fontWeight: 700 }}>Price</Span>
        </TableCell>
        <TableCell>
          <Span style={{ fontWeight: 700 }}>Setup</Span>
        </TableCell>
        <TableCell>
          <Span style={{ fontWeight: 700 }}>Status</Span>
        </TableCell>
      </TableRow>
      {night.stalls.map((stall) => {
        const status = feeStatus(stall);
        return (
          <TableRow key={stall.id}>
            <TableCell>
              <Span style={{ fontWeight: 700 }}>
                {stall.number}. {stall.stallName}
              </Span>
            </TableCell>
            <TableCell>{stall.dish}</TableCell>
            <TableCell>
              <Span style={{ apply: ["mono"] }}>{formatIDR(stall.price)}</Span>
            </TableCell>
            <TableCell>
              <Span style={{ apply: ["mono"] }}>{stall.setup}</Span>
            </TableCell>
            <TableCell>
              <Span
                style={{
                  color: status === "confirmed" ? "#166534" : "#92400e",
                  fontWeight: 700,
                }}
              >
                {status}
              </Span>
            </TableCell>
          </TableRow>
        );
      })}
    </Table>
  );
}

export function KitFooter() {
  return (
    <Column style={{ gap: 6, alignItems: "center" }}>
      <Text style={{ apply: ["quiet"], textAlign: "center" }}>
        Pasar Malam Merdeka · Jalan Merdeka, Kota Harapan · Saturday 28
        November 2026, 17:00 to 23:00 · Twelve stalls, one lantern-lit
        night
      </Text>
      <Text style={{ apply: ["quiet"], textAlign: "center" }}>
        One market file rendered this, stallholder email, market page,
        stall permits and dish cards, with Hyper Elements.
      </Text>
    </Column>
  );
}
