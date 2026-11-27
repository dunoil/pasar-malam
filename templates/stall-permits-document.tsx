import {
  Column,
  Document,
  Heading,
  List,
  ListItem,
  PageFooter,
  PageHeader,
  PageNumber,
  Row,
  Text,
} from "@hyper-elements/react";
import { marketNight } from "../src/data/market";
import type { MarketNight } from "../src/data/market";
import { feeStatus, formatIDR } from "../src/data/market";
import { marketTheme } from "../src/theme";
import { LanternMark } from "../src/components/shared";

/**
 * OUTPUT 3: The stall permits (Document root -> print HTML via
 * render(), PDF via renderPdf() from @hyper-elements/react/pdf).
 *
 * One A4 permit per stall, printed for the market office: the stall's
 * facts, its dish and price, its fee and power, the market rules and
 * a signature line. Document pages clip, never flow, so each stall
 * gets its own Document.Page, twelve stalls, twelve pages, verified
 * from the real PDF bytes.
 */
export function StallPermitsDocument({ night = marketNight }: { night?: MarketNight }) {
  return (
    <Document
      theme={marketTheme}
      size="A4"
      margin={42}
      title={`Stall permits, ${night.date}`}
      lang="en"
      style={{ gap: 20 }}
    >
      <PageHeader style={{ padding: { bottom: 10 } }}>
        <Row style={{ gap: 10, alignItems: "center" }} stackOnMobile={false}>
          <LanternMark size={1} />
          <Text style={{ fontWeight: 700, fontSize: 11 }}>
            {night.market} · Stall permits · {night.date}
          </Text>
        </Row>
      </PageHeader>
      <PageFooter style={{ padding: { top: 10 } }}>
        <Text style={{ fontSize: 10, color: "#5b5f7a" }}>
          Permit <PageNumber /> of <PageNumber total /> · One market file
          rendered this permit · {night.market} · {night.date}
        </Text>
      </PageFooter>

      {night.stalls.map((stall) => (
        <Document.Page key={stall.id} style={{ gap: 16 }}>
          <Row style={{ gap: 16, alignItems: "center" }} stackOnMobile={false}>
            <Column style={{ gap: 4 }}>
              <Heading level={1} style={{ fontSize: 26 }}>
                {stall.stallName}
              </Heading>
              <Text>
                Stall {stall.number} · {stall.id} · {stall.holder} ·{" "}
                {stall.category} · status: {feeStatus(stall)}
              </Text>
            </Column>
            <Column style={{ gap: 0, alignItems: "end" }}>
              <Text
                style={{ apply: ["stamp"], color: "#a31621", width: 84 }}
              >
                PERMIT
              </Text>
            </Column>
          </Row>

          <Text style={{ fontWeight: 700, fontSize: 15 }}>
            Signature dish: {stall.dish}, {formatIDR(stall.price)}
          </Text>
          <Text>{stall.note}</Text>

          <Heading level={3}>The assignment</Heading>
          <List type="bullet">
            <ListItem>
              Setup by {stall.setup} on {night.date}, {night.hours}, at{" "}
              {night.street}.
            </ListItem>
            <ListItem>
              Power allocation: {stall.power} W. Stay inside it, and no
              generator hums on the street after 17:00.
            </ListItem>
            <ListItem>
              Pitch fee: {formatIDR(stall.fee)},{" "}
              {feeStatus(stall) === "confirmed"
                ? "paid, this permit is the receipt."
                : "still due, pay at the market office before 16:30."}
            </ListItem>
            <ListItem>
              Cook only what this permit lists. A second dish needs a
              second permit.
            </ListItem>
          </List>

          <Heading level={3}>The market rules</Heading>
          <List type="number">
            {night.rules.map((rule) => (
              <ListItem key={rule}>{rule}</ListItem>
            ))}
          </List>

          <Column
            style={{
              gap: 6,
              padding: { top: 12 },
              border: { top: "1px dashed #5b5f7a" },
            }}
          >
            <Text style={{ fontWeight: 700 }}>
              Sign at the market office, then set up.
            </Text>
            <Text>
              Stallholder ______________________ · Market officer
              ______________________ · Date ____________
            </Text>
          </Column>
        </Document.Page>
      ))}
    </Document>
  );
}

StallPermitsDocument.PreviewProps = { night: marketNight };
export default StallPermitsDocument;
