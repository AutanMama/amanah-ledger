const naira = new Intl.NumberFormat("en-NG", { maximumFractionDigits: 0 });

export function money(amount) {
  return `₦${naira.format(Math.round(amount))}`;
}

// Signed amount for ledger rows: money in is "+", money out is "−".
export function signed(entry) {
  return `${entry.type === "in" ? "+" : "−"}${money(entry.amount)}`;
}

export function refNo(entry) {
  return `AMN/${entry.date.slice(0, 4)}/${String(entry.id).padStart(4, "0")}`;
}

const LOCALE = { en: "en-GB", ha: "ha-NG" };

export function day(iso, lang = "en") {
  return new Date(iso.length === 10 ? `${iso}T12:00:00` : iso).toLocaleDateString(LOCALE[lang], {
    day: "numeric",
    month: "short",
  });
}


export function dateTime(iso) {
  return new Date(iso).toLocaleString("en-GB", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

const MONTHS = {
  en: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
  ha: ["Janairu", "Faburairu", "Maris", "Afirilu", "Mayu", "Yuni", "Yuli", "Agusta", "Satumba", "Oktoba", "Nuwamba", "Disamba"],
};

export function monthName(key, lang = "en") {
  const [year, month] = key.split("-");
  return `${MONTHS[lang][Number(month) - 1]} ${year}`;
}

// Spelled out with our own month names, since browsers don't all know Hausa ones.
export function fullDate(date, lang = "en") {
  return `${date.getDate()} ${MONTHS[lang][date.getMonth()]} ${date.getFullYear()}`;
}
