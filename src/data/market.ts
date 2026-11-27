/**
 * The market file, the kit's single source of truth.
 *
 * One night at Pasar Malam Merdeka, a fictional Indonesian night
 * market on Jalan Merdeka: twelve stalls, each with its holder, its
 * signature dish, its price in rupiah, its pitch fee, its power
 * allocation and its setup time. The stallholder emails, the public
 * market page, the printed stall permits and the dish cards all read
 * this file, so they can never disagree about which stall sells the
 * sate, or what time its holder must be set up by.
 *
 * "Tonight" is fixed in the file (Saturday 28 November 2026), never
 * read from the clock, so a re-run of the batch reproduces the same
 * assignments, the same fees and the same permits.
 */

export type StallStatus = "confirmed" | "fee due";

export interface Stall {
  /** Stable stall id, e.g. "PM-01". */
  id: string;
  number: number; // pitch number, 1 to 12
  stallName: string;
  holder: string;
  dish: string;
  category: string;
  price: number; // rupiah, the dish's menu price
  fee: number; // rupiah, the night's pitch fee
  power: number; // watts allocated to the pitch
  setup: string; // setup time, e.g. "15:30"
  note: string;
  feePaid: boolean;
}

export interface MarketNight {
  market: string;
  street: string;
  date: string; // fixed "tonight" for the whole kit
  hours: string;
  summary: string;
  rules: string[];
  stalls: Stall[];
}

export const TONIGHT = "2026-11-28";

/** A stall's fee status, computed from the file, never typed by hand. */
export function feeStatus(stall: Stall): StallStatus {
  return stall.feePaid ? "confirmed" : "fee due";
}

/** Rupiah, e.g. 25000 -> "Rp 25.000". */
export function formatIDR(n: number): string {
  return `Rp ${n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".")}`;
}

export function stallById(night: MarketNight, id: string): Stall {
  const stall = night.stalls.find((s) => s.id === id);
  if (!stall) throw new Error(`unknown stall ${id}`);
  return stall;
}

export function totalFees(night: MarketNight): number {
  return night.stalls.reduce((sum, s) => sum + s.fee, 0);
}

export function confirmedCount(night: MarketNight): number {
  return night.stalls.filter((s) => feeStatus(s) === "confirmed").length;
}

export const marketNight: MarketNight = {
  market: "Pasar Malam Merdeka",
  street: "Jalan Merdeka, Kota Harapan",
  date: "Saturday 28 November 2026",
  hours: "17:00 to 23:00",
  summary:
    "Twelve stalls, one lantern-lit night. Sate smoke, martabak butter, es cendol ice and wedang jahe steam, all on one street, all from one market file. Nine stalls have paid their pitch fee and are confirmed, three still owe it, and every holder gets the same assignment: a stall number, a setup time, a power allocation and the rules, in the email, on the page and on the printed permit.",
  rules: [
    "Set up by your setup time, not a minute later: the lanterns go on at 17:00 and the street opens with them.",
    "Cook only what your permit lists. A second dish needs a second permit, and the market office closes at 16:00.",
    "Power is allocated, not unlimited: stay inside your watts, and no generator hums on the street after 17:00.",
    "The pitch fee is paid before the night starts. A stall whose fee is due trades on a promise, and promises end at 16:30.",
    "Leave the pitch as you found it. The street sweepers start at 23:15, and they remember who left the oil.",
  ],
  stalls: [
    {
      id: "PM-01",
      number: 1,
      stallName: "Sate Pak Budi",
      holder: "Budi Santoso",
      dish: "Sate ayam",
      category: "Grill",
      price: 25000,
      fee: 150000,
      power: 500,
      setup: "15:30",
      note: "Charcoal grill at the back of the pitch, peanut sauce kept warm in the bain-marie, ten skewers a portion, lontong on the side.",
      feePaid: true,
    },
    {
      id: "PM-02",
      number: 2,
      stallName: "Nasi Goreng Sari Rasa",
      holder: "Sari Wulandari",
      dish: "Nasi goreng",
      category: "Wok",
      price: 20000,
      fee: 150000,
      power: 900,
      setup: "15:00",
      note: "One wok, one flame, cooked to order. The wok station needs the full 900 watts, so nothing else shares its socket.",
      feePaid: true,
    },
    {
      id: "PM-03",
      number: 3,
      stallName: "Martabak Bang Agus",
      holder: "Agus Prasetyo",
      dish: "Martabak manis",
      category: "Sweet",
      price: 30000,
      fee: 175000,
      power: 600,
      setup: "15:30",
      note: "The thick pan takes twenty minutes to heat, so the first martabak leaves the pan at 17:00 sharp. Chocolate, cheese, or both.",
      feePaid: true,
    },
    {
      id: "PM-04",
      number: 4,
      stallName: "Es Cendol Dewi",
      holder: "Dewi Lestari",
      dish: "Es cendol",
      category: "Drinks",
      price: 12000,
      fee: 100000,
      power: 300,
      setup: "16:00",
      note: "Ice shaver and cendol press on the front counter, palm sugar poured last so the layers show. Bring your own ice chest.",
      feePaid: false,
    },
    {
      id: "PM-05",
      number: 5,
      stallName: "Bakso Pak Joko",
      holder: "Joko Susilo",
      dish: "Bakso",
      category: "Soup",
      price: 18000,
      fee: 150000,
      power: 800,
      setup: "15:00",
      note: "The broth pot simmers from 15:00 and is never allowed to boil dry. Meatballs, noodles, tofu, and a ladle that never rests.",
      feePaid: true,
    },
    {
      id: "PM-06",
      number: 6,
      stallName: "Gado-Gado Bu Ratna",
      holder: "Ratna Wijaya",
      dish: "Gado-gado",
      category: "Salad",
      price: 15000,
      fee: 125000,
      power: 300,
      setup: "16:00",
      note: "Vegetables blanched at home, peanut sauce ground at the stall. No flame at all, which is why this pitch takes only 300 watts.",
      feePaid: true,
    },
    {
      id: "PM-07",
      number: 7,
      stallName: "Pisang Goreng Mas Rudi",
      holder: "Rudi Hartono",
      dish: "Pisang goreng",
      category: "Fried",
      price: 10000,
      fee: 100000,
      power: 700,
      setup: "15:30",
      note: "Bananas fried in small batches so every portion leaves the oil crisp. The fryer is the pitch's whole power budget, use it well.",
      feePaid: false,
    },
    {
      id: "PM-08",
      number: 8,
      stallName: "Soto Ayam Bu Maya",
      holder: "Maya Kusuma",
      dish: "Soto ayam",
      category: "Soup",
      price: 22000,
      fee: 150000,
      power: 800,
      setup: "15:00",
      note: "Turmeric broth, shredded chicken, bean sprouts and a boiled egg. The second pot is the spare, it stays lidded until the first runs low.",
      feePaid: true,
    },
    {
      id: "PM-09",
      number: 9,
      stallName: "Kerak Telor Betawi",
      holder: "Andi Wijaya",
      dish: "Kerak telor",
      category: "Grill",
      price: 25000,
      fee: 175000,
      power: 600,
      setup: "15:30",
      note: "Cooked in the charcoal pan, flipped once, never twice. The egg sets on the pan, so the stall needs its charcoal lit by 16:00.",
      feePaid: true,
    },
    {
      id: "PM-10",
      number: 10,
      stallName: "Klepon Mbak Sinta",
      holder: "Sinta Rahmawati",
      dish: "Klepon",
      category: "Sweet",
      price: 8000,
      fee: 100000,
      power: 300,
      setup: "16:30",
      note: "Palm-sugar rice balls rolled in grated coconut, made in the morning and sold at room temperature. The lightest pitch on the street.",
      feePaid: true,
    },
    {
      id: "PM-11",
      number: 11,
      stallName: "Ayam Geprek Mas Fajar",
      holder: "Fajar Nugroho",
      dish: "Ayam geprek",
      category: "Fried",
      price: 18000,
      fee: 150000,
      power: 700,
      setup: "15:30",
      note: "Fried chicken smashed to order, sambal by the spoonful. The chilli level is the customer's choice, the stall never decides for them.",
      feePaid: false,
    },
    {
      id: "PM-12",
      number: 12,
      stallName: "Wedang Jahe Pak Slamet",
      holder: "Slamet Riyadi",
      dish: "Wedang jahe",
      category: "Drinks",
      price: 10000,
      fee: 100000,
      power: 500,
      setup: "16:00",
      note: "Ginger tea brewed in the copper pot, served hot in small glasses. The last stall on the street, and the warmest one to end the night at.",
      feePaid: true,
    },
  ],
};

export interface Stallholder {
  firstName: string;
  stallIndex: number;
  ref: string;
}

export const sampleStallholder: Stallholder = {
  firstName: "Budi",
  stallIndex: 0,
  ref: "STL-0101",
};

/**
 * Deterministic stallholder generation, no clock, no randomness.
 * One holder per stall, in stall order, so a corrections run
 * re-renders only the records that changed.
 */
export function makeStallholders(count: number): Stallholder[] {
  const out: Stallholder[] = [];
  for (let i = 0; i < count; i++) {
    const stall = marketNight.stalls[i % marketNight.stalls.length];
    out.push({
      firstName: stall.holder.split(" ")[0],
      stallIndex: i % marketNight.stalls.length,
      ref: `STL-${String(101 + ((i * 37) % 880)).padStart(4, "0")}`,
    });
  }
  return out;
}
