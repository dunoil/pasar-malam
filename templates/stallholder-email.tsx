import {
  Button,
  Column,
  Email,
  Heading,
  Link,
  List,
  ListItem,
  MergeTag,
  Text,
} from "@hyper-elements/react";
import { marketNight } from "../src/data/market";
import type { MarketNight, Stallholder } from "../src/data/market";
import { feeStatus } from "../src/data/market";
import { marketTheme } from "../src/theme";
import {
  FeeDueBlock,
  KitFooter,
  NightLine,
  StallFacts,
  StallTable,
  Wordmark,
} from "../src/components/shared";

/**
 * OUTPUT 1: The stallholder email (Email root -> email-safe HTML + a
 * plain-text twin from the same render).
 *
 * Personal in the way a market needs: each holder gets their own
 * stall first, number, dish, setup time, power allocation, pitch fee,
 * with the status computed from the file, then the night's stalls and
 * the market rules. No Svg, no remote images: the LanternMark is
 * layout, so the email survives image-blocking inboxes.
 */
export function StallholderEmail({
  night = marketNight,
  stallholder,
}: {
  night?: MarketNight;
  stallholder?: Stallholder;
}) {
  const stall = stallholder
    ? night.stalls[stallholder.stallIndex]
    : undefined;
  const status = stall ? feeStatus(stall) : undefined;
  return (
    <Email
      theme={marketTheme}
      width={600}
      previewText={
        stall
          ? `Your stall: ${stall.stallName}, Stall ${stall.number}, setup ${stall.setup} (${status}).`
          : "Pasar Malam Merdeka, Saturday 28 November: 12 stalls, one lantern-lit night."
      }
      title={`Your stall assignment, ${night.date}`}
      lang="en"
      style={{ gap: 20 }}
    >
      <Column style={{ apply: ["card"] }}>
        <Wordmark night={night} />
        <Heading level={1} style={{ mobile: { fontSize: 26 } }}>
          Hello, <MergeTag name="first_name" />
        </Heading>
        <Text>{night.summary}</Text>
        <NightLine night={night} />
        {stall ? <StallFacts night={night} stall={stall} /> : null}
        <FeeDueBlock night={night} />
        <Heading level={2}>The twelve stalls</Heading>
        <StallTable night={night} />
        <Heading level={2}>The market rules</Heading>
        <List type="number">
          {night.rules.map((rule) => (
            <ListItem key={rule}>{rule}</ListItem>
          ))}
        </List>
        <Text>
          The lanterns go on at 17:00 and the street opens with them.
          Arrive at your setup time, not at opening, so the street is
          ready before the first visitor walks in.
        </Text>
        <Button href="https://pasarmalam.example/stalls">
          See your stall
        </Button>
        {stallholder ? (
          <Text style={{ apply: ["quiet"] }}>
            Stall assignment for {stallholder.ref}. The setup time and
            fee status above are computed from the market file, the
            same numbers the printed permit shows.
          </Text>
        ) : null}
      </Column>
      <KitFooter />
      <Text style={{ apply: ["quiet"], textAlign: "center" }}>
        You receive stall assignments because you hold a stall at Pasar
        Malam Merdeka.{" "}
        <Link href="{{unsubscribe_url}}">Unsubscribe</Link>
      </Text>
    </Email>
  );
}

StallholderEmail.PreviewProps = { night: marketNight };
export default StallholderEmail;
