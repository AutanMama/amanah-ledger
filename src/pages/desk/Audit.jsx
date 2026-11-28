import { Link } from "react-router-dom";
import { people, ROLE_LABEL } from "../../data/seed";
import { dateTime, money, refNo } from "../../lib/format";
import { useLedger } from "../../context/LedgerContext";

const personOf = (id) => people.find((p) => p.id === id);
const VERB = { recorded: "recorded", approved: "approved", rejected: "rejected" };
const TONE = { recorded: "bg-muted", approved: "bg-approved", rejected: "bg-rejected" };

export default function Audit() {
  const { audit, entries } = useLedger();
  const rows = [...audit].sort((a, b) => b.time.localeCompare(a.time));
  const entryOf = (id) => entries.find((e) => e.id === id);

  return (
    <>
      <p className="label text-laterite">Audit trail</p>
      <h1 className="mt-3 text-[32px] leading-tight font-bold sm:text-4xl">Every action, in order</h1>
      <p className="mt-3 max-w-2xl text-muted">Nothing here can be edited or deleted. A mistake is corrected with a new entry, so the record of the old one stays.</p>

      <ol className="mt-8 overflow-hidden rounded-[10px] border border-line bg-card">
        {rows.map((a, i) => {
          const e = entryOf(a.entry);
          const p = personOf(a.actor);
          return (
            <li key={i} className="grid gap-1 border-t border-line px-5 py-3.5 first:border-t-0 sm:grid-cols-[150px_1fr_auto] sm:items-center sm:gap-4">
              <span className="figure text-sm text-muted">{dateTime(a.time)}</span>
              <span className="flex min-w-0 items-start gap-2.5 text-[15px]">
                <span className={`mt-2 size-2 shrink-0 rounded-full ${TONE[a.action]}`} aria-hidden />
                <span>
                  <span className="font-semibold">{p?.name}</span> <span className="text-muted">({ROLE_LABEL[p?.role]})</span> {VERB[a.action]}{" "}
                  <Link to={`/desk/entries/${a.entry}`} className="font-medium underline decoration-line underline-offset-4 hover:decoration-ink">
                    {e?.description}
                  </Link>
                </span>
              </span>
              <span className="figure text-sm text-muted sm:text-right">
                {e && refNo(e)} · {e && money(e.amount)}
              </span>
            </li>
          );
        })}
      </ol>
    </>
  );
}
