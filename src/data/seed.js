// Demo data for one mosque. Names, amounts and entries are fictional.

export const mosque = {
  name: "Masjid Al-Noor",
  area: "Wuse II, Abuja",
  // Spending above this needs a second signature from the committee.
  approvalLimit: 50000,
};

export const people = [
  { id: "sani", name: "Malam Sani Bello", role: "treasurer" },
  { id: "aisha", name: "Hajiya Aisha Musa", role: "committee" },
  { id: "ibrahim", name: "Alhaji Ibrahim Danjuma", role: "chairman" },
  { id: "yusuf", name: "Malam Yusuf Abdullahi", role: "secretary" },
];

export const ROLE_LABEL = {
  treasurer: "Treasurer",
  committee: "Committee member",
  chairman: "Committee chairman",
  secretary: "Secretary",
};

// Who may do what. Approving also requires not being the person who recorded it.
export const PERMISSIONS = {
  record: ["treasurer", "secretary", "chairman"],
  approve: ["committee", "chairman"],
};

export const funds = [
  {
    id: "general",
    name: { en: "General fund", ha: "Asusun gama-gari" },
    about: { en: "Running costs: power, water, cleaning and upkeep.", ha: "Kuɗin gudanarwa: wuta, ruwa, tsabta da gyara." },
  },
  {
    id: "roof",
    name: { en: "Roof repair", ha: "Gyaran rufi" },
    about: { en: "New sheets and trusses over the main prayer hall before the rains.", ha: "Sababbin kwanoni da katakai a kan babban ɗakin sallah kafin damina." },
    target: 3000000,
    photo: "/photos/dome-gold.webp",
  },
  {
    id: "iftar",
    name: { en: "Ramadan iftar 2027", ha: "Buɗa-baki Ramadan 2027" },
    about: { en: "Evening meals for about 300 people a night through Ramadan.", ha: "Abincin buɗa-baki ga mutum kusan 300 kowane dare a Ramadan." },
    target: 2400000,
    photo: "/photos/congregation.webp",
    focus: "center 78%",
  },
  {
    id: "islamiyya",
    name: { en: "Islamiyya teachers", ha: "Malaman Islamiyya" },
    about: { en: "Monthly allowance for the four teachers of the weekend school.", ha: "Alawus na wata-wata ga malamai huɗu na makarantar karshen mako." },
  },
  {
    id: "borehole",
    name: { en: "Borehole", ha: "Rijiyar burtsatse" },
    about: { en: "A borehole for wudu and for the neighbourhood. Completed in October.", ha: "Rijiyar burtsatse don alwala da unguwa. An kammala a Oktoba." },
    target: 1500000,
    photo: "/photos/minaret.webp",
  },
];

// Each entry: type "in" (money received) or "out" (money spent).
// status: "posted" (needs one signature), "pending", "approved" or "rejected".
const raw = [
  ["2026-09-01", "in", "general", 640000, "Balance brought forward", "August accounts", "sani"],
  ["2026-09-05", "in", "general", 286500, "Jumu'ah collection", "Congregation", "sani"],
  ["2026-09-06", "out", "general", 38000, "Electricity token", "AEDC", "sani", "posted"],
  ["2026-09-08", "in", "borehole", 900000, "Donation for the borehole", "Alhaji Musa Kabir", "sani"],
  ["2026-09-10", "in", "islamiyya", 480000, "Teachers' allowance, Sept to Nov", "Alhaji Umar Faruk", "sani"],
  ["2026-09-12", "in", "general", 301200, "Jumu'ah collection", "Congregation", "sani"],
  ["2026-09-14", "out", "islamiyya", 160000, "Teachers' allowance, September", "4 Islamiyya teachers", "sani", "approved", "aisha"],
  ["2026-09-15", "in", "borehole", 450000, "Donation for the borehole", "Women's group", "yusuf"],
  ["2026-09-19", "in", "general", 274800, "Jumu'ah collection", "Congregation", "sani"],
  ["2026-09-22", "out", "borehole", 1180000, "Borehole drilling and pump", "Kaduna Drillers Ltd", "sani", "approved", "ibrahim"],
  ["2026-09-26", "in", "general", 318000, "Jumu'ah collection", "Congregation", "sani"],
  ["2026-09-29", "out", "general", 24500, "Cleaning supplies", "Wuse Market", "yusuf", "posted"],
  ["2026-10-03", "in", "general", 296300, "Jumu'ah collection", "Congregation", "sani"],
  ["2026-10-04", "in", "borehole", 150000, "Donation for the borehole", "Anonymous", "sani"],
  ["2026-10-07", "out", "borehole", 265000, "Overhead tank and plumbing", "Garba & Sons Plumbing", "sani", "approved", "aisha"],
  ["2026-10-08", "out", "general", 42000, "Electricity token", "AEDC", "sani", "posted"],
  ["2026-10-10", "in", "general", 288900, "Jumu'ah collection", "Congregation", "sani"],
  ["2026-10-12", "in", "roof", 750000, "Pledge for the roof, first part", "Alhaji Bashir Lawal", "sani"],
  ["2026-10-14", "out", "islamiyya", 160000, "Teachers' allowance, October", "4 Islamiyya teachers", "sani", "approved", "aisha"],
  ["2026-10-17", "in", "general", 305600, "Jumu'ah collection", "Congregation", "sani"],
  ["2026-10-18", "out", "general", 95000, "Rug cleaning, main hall", "Clean Sweep Services", "yusuf", "rejected", "ibrahim", "Quote is double last year's. Get two more quotes first."],
  ["2026-10-19", "in", "roof", 420000, "Roof appeal after Jumu'ah", "Congregation", "sani"],
  ["2026-10-24", "in", "general", 279400, "Jumu'ah collection", "Congregation", "sani"],
  ["2026-10-26", "in", "iftar", 300000, "Iftar sponsorship", "Hajiya Fatima Sule", "yusuf"],
  ["2026-10-28", "out", "general", 48500, "Generator diesel", "NNPC Wuse", "sani", "posted"],
  ["2026-10-31", "in", "general", 312700, "Jumu'ah collection", "Congregation", "sani"],
  ["2026-11-02", "in", "roof", 380000, "Roof appeal, second Friday", "Congregation", "sani"],
  ["2026-11-04", "in", "iftar", 250000, "Iftar sponsorship", "Abuja traders' association", "sani"],
  ["2026-11-07", "in", "general", 298100, "Jumu'ah collection", "Congregation", "sani"],
  ["2026-11-09", "out", "roof", 620000, "Roof trusses, treated timber", "Zuba Timber Market", "sani", "approved", "aisha"],
  ["2026-11-10", "out", "general", 41000, "Electricity token", "AEDC", "sani", "posted"],
  ["2026-11-14", "in", "general", 321500, "Jumu'ah collection", "Congregation", "sani"],
  ["2026-11-14", "out", "islamiyya", 160000, "Teachers' allowance, November", "4 Islamiyya teachers", "sani", "approved", "ibrahim"],
  ["2026-11-16", "in", "roof", 250000, "Donation for the roof", "Dr. Halima Abubakar", "yusuf"],
  ["2026-11-18", "in", "iftar", 180000, "Iftar sponsorship", "Anonymous", "sani"],
  ["2026-11-21", "in", "general", 307900, "Jumu'ah collection", "Congregation", "sani"],
  ["2026-11-24", "out", "general", 18500, "Light bulbs and fittings", "Banex Plaza", "yusuf", "posted"],
  ["2026-11-27", "out", "roof", 85000, "Roofing sheets, first 40 pieces", "Dei-Dei Building Materials", "sani", "pending"],
  ["2026-11-28", "out", "general", 120000, "Sound system repair", "Wuse Electronics", "ibrahim", "pending"],
];

// Receipt lines for spending, so every naira out can be checked.
const receipts = {
  "Electricity token": [["Prepaid units", 1]],
  "Borehole drilling and pump": [["Drilling, 80 m", 780000], ["Submersible pump, 1.5 hp", 310000], ["Casing and gravel pack", 90000]],
  "Overhead tank and plumbing": [["5,000 L tank", 165000], ["Tank stand, welded", 60000], ["Pipes, taps and labour", 40000]],
  "Roof trusses, treated timber": [["Treated timber, 2×4, 90 lengths", 495000], ["Nails and straps", 45000], ["Transport from Zuba", 80000]],
  "Roofing sheets, first 40 pieces": [["Aluminium sheet, 0.55 mm × 40", 80000], ["Delivery", 5000]],
  "Sound system repair": [["Amplifier repair", 70000], ["2 replacement speakers", 50000]],
  "Generator diesel": [["Diesel, 40 L", 48500]],
  "Cleaning supplies": [["Detergent, mops and brooms", 24500]],
  "Light bulbs and fittings": [["LED bulbs × 12", 14400], ["Fittings", 4100]],
  "Rug cleaning, main hall": [["Deep clean, 600 m²", 95000]],
};

function receiptFor(description, amount) {
  if (description.startsWith("Teachers' allowance")) return [["4 teachers × ₦40,000", amount]];
  const lines = receipts[description];
  if (!lines) return null;
  return lines.map(([item, value]) => [item, lines.length === 1 ? amount : value]);
}

function at(date, hour) {
  return `${date}T${String(hour).padStart(2, "0")}:${hour % 2 ? "20" : "05"}:00+01:00`;
}

export const seedEntries = raw.map(([date, type, fund, amount, description, party, recordedBy, status, decidedBy, note], i) => ({
  id: 101 + i,
  date,
  type,
  fund,
  amount,
  description,
  party,
  recordedBy,
  recordedAt: at(date, 13),
  status: status || "posted",
  decidedBy: decidedBy || null,
  decidedAt: decidedBy ? at(date, 18) : null,
  note: note || "",
  receipt: type === "out" ? receiptFor(description, amount) : null,
}));

export const seedAudit = seedEntries.flatMap((e) => {
  const rows = [{ time: e.recordedAt, actor: e.recordedBy, action: "recorded", entry: e.id }];
  if (e.decidedBy) rows.push({ time: e.decidedAt, actor: e.decidedBy, action: e.status, entry: e.id, note: e.note });
  return rows;
});
