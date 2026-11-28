import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import { people } from "../../data/seed";
import { day, refNo, signed } from "../../lib/format";
import StatusChip from "../ui/StatusChip";

const nameOf = (id) => people.find((p) => p.id === id)?.name;

export default function DeskEntryList({ entries, empty }) {
  if (entries.length === 0) {
    return <p className="rounded-[10px] border border-dashed border-line p-8 text-center text-muted">{empty}</p>;
  }
  return (
    <ul className="overflow-hidden rounded-[10px] border border-line bg-card">
      {entries.map((e) => (
        <li key={e.id} className="border-t border-line first:border-t-0">
          <Link
            to={`/desk/entries/${e.id}`}
            className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-2 px-4 py-3.5 hover:bg-sunk/50 sm:grid-cols-[150px_1fr_auto_auto_16px] sm:px-5"
          >
            <span className="figure hidden text-sm text-muted sm:block">{refNo(e)}</span>
            <span className="min-w-0">
              <span className="block truncate font-medium">{e.description}</span>
              <span className="block truncate text-sm text-muted">
                {day(e.date)} · {e.party} · by {nameOf(e.recordedBy)}
              </span>
            </span>
            <span className="order-last sm:order-none">
              <StatusChip status={e.status} />
            </span>
            <span className={`figure text-right ${e.type === "in" ? "text-approved" : ""}`}>{signed(e)}</span>
            <ChevronRight className="hidden size-4 text-muted sm:block" aria-hidden />
          </Link>
        </li>
      ))}
    </ul>
  );
}
