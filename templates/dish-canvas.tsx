import {
  Canvas,
  Column,
  Heading,
  Row,
  Text,
  token,
} from "@hyper-elements/react";
import { marketNight } from "../src/data/market";
import type { MarketNight, Stall } from "../src/data/market";
import { feeStatus, formatIDR } from "../src/data/market";
import { marketTheme } from "../src/theme";
import { LanternMark } from "../src/components/shared";

/**
 * OUTPUT 4: The dish card (Canvas root, 1080 x 1080 -> PNG).
 *
 * A square card per stall, rendered on the server with renderImage():
 * deep indigo night ground, the lantern mark, and the signature dish
 * and its price as the heroes, the card a stallholder shares when the
 * night is on. The batch makes one card per stall (12 cards); this
 * default export is the first stall, Sate Pak Budi. Fonts arrive as
 * bytes; nothing is fetched.
 */
export function DishCanvas({
  night = marketNight,
  stall,
}: {
  night?: MarketNight;
  stall?: Stall;
}) {
  const hero = stall ?? night.stalls[0];
  return (
    <Canvas
      theme={marketTheme}
      width={1080}
      height={1080}
      title={`${hero.dish}, ${formatIDR(hero.price)}, Stall ${hero.number}, ${night.market}, ${night.date}`}
      lang="en"
      style={{
        padding: 72,
        gap: 28,
        justifyContent: "space-between",
        backgroundColor: "#1b2340",
      }}
    >
      <Column
        style={{ gap: 28, justifyContent: "space-between", height: 936 }}
        tokens={{
          colors: { foreground: "#f6efe3", muted: "#c7cbe0", primary: "#f2a007" },
        }}
      >
        <Row style={{ gap: 16, alignItems: "center" }} stackOnMobile={false}>
          <LanternMark size={1} />
          <Column style={{ gap: 0 }}>
            <Text style={{ fontWeight: 700, fontSize: 30, letterSpacing: 2 }}>
              PASAR MALAM MERDEKA
            </Text>
            <Text style={{ fontSize: 20, color: token("colors.muted") }}>
              {night.street}
            </Text>
          </Column>
        </Row>

        <Column style={{ gap: 22 }}>
          <Column
            style={{
              backgroundColor: "#e8590c",
              height: 18,
              borderRadius: 4,
            }}
          />
          <Text
            style={{
              color: "#f2a007",
              fontSize: 20,
              fontWeight: 700,
              letterSpacing: 2,
            }}
          >
            STALL {hero.number} · {hero.category.toUpperCase()} ·{" "}
            {feeStatus(hero).toUpperCase()} · {night.date}
          </Text>
          <Heading level={1} style={{ fontSize: 76, lineHeight: 1.05 }}>
            {hero.dish}: {formatIDR(hero.price)}
          </Heading>
          <Text style={{ fontSize: 28 }}>
            {hero.stallName}, by {hero.holder}.
          </Text>
          <Text style={{ fontSize: 24, color: token("colors.muted") }}>
            {hero.note}
          </Text>
        </Column>

        <Column style={{ gap: 12 }}>
          <Text style={{ apply: ["mono"], fontSize: 22, color: token("colors.muted") }}>
            Stall {hero.id} · One market file rendered this card, the
            stallholder email, the market page and the printed permit.
          </Text>
          <Text style={{ fontSize: 20, color: token("colors.muted") }}>
            {night.market} · {night.hours} · Twelve stalls, one
            lantern-lit night.
          </Text>
        </Column>
      </Column>
    </Canvas>
  );
}

DishCanvas.PreviewProps = { night: marketNight };
export default DishCanvas;
