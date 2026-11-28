import { PERMISSIONS, mosque } from "../data/seed";

// Entries that move the balance. Pending and rejected spending don't count.
export function counts(entry) {
  return entry.status === "posted" || entry.status === "approved";
}

export function totals(entries) {
  return entries.filter(counts).reduce(
    (sum, e) => {
      sum[e.type] += e.amount;
      return sum;
    },
    { in: 0, out: 0 },
  );
}

export function fundTotals(entries, fundId) {
  return totals(entries.filter((e) => e.fund === fundId));
}

export function needsSecondSignature(type, amount) {
  return type === "out" && amount > mosque.approvalLimit;
}

export function can(person, action) {
  return Boolean(person) && PERMISSIONS[action].includes(person.role);
}

// Why this person can't decide this entry, or null if they can.
export function approvalBlock(person, entry) {
  if (!can(person, "approve")) return "Your role can record entries but not approve spending.";
  if (person.id === entry.recordedBy) return "You recorded this, so you can't be its second signature. Another committee member must decide it.";
  return null;
}

export function groupByMonth(entries) {
  const groups = new Map();
  for (const e of entries) {
    const key = e.date.slice(0, 7);
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(e);
  }
  return [...groups.entries()];
}

export function newestFirst(a, b) {
  return b.date.localeCompare(a.date) || b.id - a.id;
}
