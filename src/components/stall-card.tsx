import { Column, Row, Text, defineElement, prop, token } from "@hyper-elements/react";
import { formatIDR } from "../data/market";

/**
 * `market.StallCard`, one stall, as a card: its name, holder, dish,
 * category, price, pitch fee, power and setup time.
 *
 * A custom element because the stall is the kit's unit of reuse: the
 * page grids twelve of them, and a price typed by hand, instead of
 * read from the market file, should be impossible, not just
 * unlikely. Props are typed with the prop.* builders.
 */
export const StallCard = defineElement({
  type: "market.StallCard",
  label: "Stall card",
  description:
    "One night-market stall: name, holder, signature dish, category, price, pitch fee, power and setup time.",
  props: {
    stallName: prop.text({ label: "Stall name", required: true }),
    holder: prop.text({ label: "Stallholder", required: true }),
    dish: prop.text({ label: "Signature dish", required: true }),
    category: prop.text({ label: "Category", required: true }),
    price: prop.number({ label: "Dish price (IDR)", required: true }),
    fee: prop.number({ label: "Pitch fee (IDR)", required: true }),
    power: prop.number({ label: "Power (W)", required: true }),
    setup: prop.text({ label: "Setup time", required: true }),
    status: prop.choice(["confirmed", "fee due"] as const, {
      label: "Status",
      default: "confirmed",
    }),
    note: prop.text({ label: "Note", required: true }),
  },
  render: ({ stallName, holder, dish, category, price, fee, power, setup, status, note }) => {
    const statusColor = status === "confirmed" ? "#166534" : "#92400e";
    return (
      <Column
        style={{
          gap: 8,
          backgroundColor: token("colors.paper"),
          border: {
            width: 1,
            style: "solid",
            color: status === "fee due" ? "#92400e" : token("colors.border"),
          },
          borderRadius: 8,
          padding: 18,
        }}
      >
        <Row style={{ gap: 10, alignItems: "center" }} stackOnMobile={false}>
          <Column
            style={{
              backgroundColor: "#e8590c",
              width: 14,
              height: 18,
              borderRadius: 7,
            }}
          />
          <Text style={{ fontWeight: 700, fontSize: 16 }}>{stallName}</Text>
          <Text
            style={{
              color: statusColor,
              fontWeight: 700,
              fontSize: 12,
              textTransform: "uppercase",
            }}
          >
            {status}
          </Text>
        </Row>
        <Text style={{ fontWeight: 700, fontSize: 15 }}>
          {dish} · {formatIDR(price)} · {category}
        </Text>
        <Text style={{ fontSize: 14 }}>
          {holder} · setup {setup} · {power} W · pitch fee {formatIDR(fee)}.
        </Text>
        <Text style={{ fontSize: 14 }}>{note}</Text>
      </Column>
    );
  },
});
