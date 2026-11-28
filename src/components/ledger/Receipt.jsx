import { money, refNo, day } from "../../lib/format";
import { usePrefs } from "../../context/PrefsContext";

// The supplier's receipt, typed into the ledger line by line.
export default function Receipt({ entry }) {
  const { t, lang } = usePrefs();
  if (!entry.receipt) return null;
  return (
    <div className="rounded-[6px] border border-dashed border-line bg-sunk/60 p-4 text-sm">
      <div className="flex items-baseline justify-between gap-3">
        <span className="label text-muted">{t.receipt}</span>
        <span className="figure text-xs text-muted">{refNo(entry)}</span>
      </div>
      <p className="mt-2 font-semibold">{entry.party}</p>
      <p className="text-muted">{day(entry.date, lang)}</p>
      <ul className="mt-3 space-y-1.5">
        {entry.receipt.map(([item, value]) => (
          <li key={item} className="flex justify-between gap-4">
            <span>{item}</span>
            <span className="figure">{money(value)}</span>
          </li>
        ))}
      </ul>
      <div className="mt-3 flex justify-between border-t border-line pt-2 font-semibold">
        <span>{t.total}</span>
        <span className="figure">{money(entry.amount)}</span>
      </div>
    </div>
  );
}
