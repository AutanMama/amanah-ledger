import { usePrefs } from "../../context/PrefsContext";

const STYLE = {
  pending: { symbol: "◷", tone: "text-pending bg-pending/12", key: "pendingShort" },
  approved: { symbol: "✓", tone: "text-approved bg-approved/12", key: "approved" },
  rejected: { symbol: "✕", tone: "text-rejected bg-rejected/12", key: "rejected" },
  posted: { symbol: "·", tone: "text-muted bg-sunk", key: "recorded" },
};

// A symbol goes with every colour so status never depends on colour alone.
export default function StatusChip({ status }) {
  const { t } = usePrefs();
  const s = STYLE[status];
  return (
    <span className={`label inline-flex items-center gap-1.5 rounded-[4px] px-2 py-1.5 whitespace-nowrap ${s.tone}`}>
      <span aria-hidden>{s.symbol}</span>
      {t[s.key]}
    </span>
  );
}
