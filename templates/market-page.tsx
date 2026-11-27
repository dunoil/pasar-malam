import {
  Button,
  Circle,
  Column,
  Ellipse,
  Grid,
  Heading,
  Line,
  Page,
  Path,
  Row,
  Section,
  Svg,
  Text,
  token,
} from "@hyper-elements/react";
import { marketNight } from "../src/data/market";
import type { MarketNight } from "../src/data/market";
import { marketTheme } from "../src/theme";
import { FeeDueBlock, KitFooter, LanternMark, NightLine } from "../src/components/shared";
import { StallCard } from "../src/components/stall-card";
import { feeStatus } from "../src/data/market";

/**
 * OUTPUT 2: The public market page (Page root -> responsive web
 * HTML, no client-side JavaScript).
 *
 * The street door: a deep-indigo hero with real Svg lantern art
 * (allowed here, forbidden in the email), every stall as a typed
 * market.StallCard, and the market rules and directions where
 * everyone can read them.
 */
export function MarketPage({ night = marketNight }: { night?: MarketNight }) {
  return (
    <Page
      theme={marketTheme}
      width={1100}
      title={`${night.market}, ${night.date}`}
      description={night.summary}
      lang="en"
      style={{ gap: 0 }}
    >
      <Section
        style={{
          backgroundColor: "#1b2340",
          padding: [48, 40],
          gap: 20,
          mobile: { padding: [32, 20] },
        }}
        tokens={{
          colors: {
            foreground: "#f6efe3",
            muted: "#c7cbe0",
            primary: "#f2a007",
          },
        }}
      >
        <Row style={{ gap: 32, alignItems: "start" }}>
          <Column style={{ gap: 14 }}>
            <Text
              style={{
                color: "#f2a007",
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: 2,
                textTransform: "uppercase",
              }}
            >
              {`${night.market} · ${night.street} · ${night.date}`}
            </Text>
            <Heading level={1} style={{ fontSize: 46, mobile: { fontSize: 30 } }}>
              Twelve stalls, one lantern-lit night.
            </Heading>
            <Text style={{ fontSize: 17 }}>{night.summary}</Text>
            <NightLine night={night} />
            <Row style={{ gap: 12 }}>
              <Button href="https://pasarmalam.example/visit">
                Plan your visit
              </Button>
              <Button
                href="https://pasarmalam.example/permits"
                variant="secondary"
                style={{ color: "#232946" }}
              >
                Print the permits
              </Button>
            </Row>
          </Column>
          <Column style={{ gap: 12, alignItems: "center" }}>
            <Svg
              width={220}
              height={170}
              viewBox="0 0 220 170"
              title="Lanterns over the street"
            >
              <Circle
                cx={185}
                cy={28}
                r={16}
                style={{ fill: "#f6efe3" }}
              />
              <Line
                x1={10}
                y1={20}
                x2={210}
                y2={20}
                style={{ stroke: "#f2a007", strokeWidth: 2 }}
              />
              <Line
                x1={55}
                y1={20}
                x2={55}
                y2={48}
                style={{ stroke: "#c7cbe0", strokeWidth: 2 }}
              />
              <Ellipse cx={55} cy={62} rx={16} ry={20} style={{ fill: "#e8590c" }} />
              <Line
                x1={110}
                y1={20}
                x2={110}
                y2={52}
                style={{ stroke: "#c7cbe0", strokeWidth: 2 }}
              />
              <Ellipse cx={110} cy={66} rx={16} ry={20} style={{ fill: "#f2a007" }} />
              <Line
                x1={165}
                y1={20}
                x2={165}
                y2={48}
                style={{ stroke: "#c7cbe0", strokeWidth: 2 }}
              />
              <Ellipse cx={165} cy={62} rx={16} ry={20} style={{ fill: "#e8590c" }} />
              <Line
                x1={10}
                y1={150}
                x2={210}
                y2={150}
                style={{ stroke: "#f2a007", strokeWidth: 3 }}
              />
              <Path
                d="M30 150 L45 120 L60 150 Z"
                style={{ fill: "#2a3554" }}
              />
              <Path
                d="M95 150 L110 112 L125 150 Z"
                style={{ fill: "#2a3554" }}
              />
              <Path
                d="M160 150 L175 120 L190 150 Z"
                style={{ fill: "#2a3554" }}
              />
            </Svg>
            <LanternMark size={1} />
            <Text style={{ apply: ["quiet"], color: "#c7cbe0", textAlign: "center" }}>
              The lantern mark: red and amber lanterns on one string,
              the same mark your stall email and the printed permit
              carry.
            </Text>
          </Column>
        </Row>
      </Section>

      <Section style={{ padding: [36, 40], gap: 24, mobile: { padding: [24, 20] } }}>
        <FeeDueBlock night={night} />
        <Heading level={2}>The twelve stalls</Heading>
        <Grid columns={2} style={{ gap: 16 }}>
          {night.stalls.map((stall) => (
            <StallCard
              key={stall.id}
              stallName={stall.stallName}
              holder={stall.holder}
              dish={stall.dish}
              category={stall.category}
              price={stall.price}
              fee={stall.fee}
              power={stall.power}
              setup={stall.setup}
              status={feeStatus(stall)}
              note={stall.note}
            />
          ))}
        </Grid>
        <Heading level={2}>How to find it</Heading>
        <Text style={{ color: token("colors.muted"), fontSize: 14 }}>
          {night.street}, {night.date}, {night.hours}. The street
          closes to traffic at 16:00, so come on foot or by bicycle,
          and follow the lanterns: the first stall is sate, the last
          is wedang jahe, and everything between them is worth the
          walk. Bring cash, small notes travel fastest at a night
          market.
        </Text>
      </Section>

      <Section style={{ padding: [28, 40], mobile: { padding: [20, 20] } }}>
        <KitFooter />
      </Section>
    </Page>
  );
}

MarketPage.PreviewProps = { night: marketNight };
export default MarketPage;
