import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ChevronLeft, ChevronRight, Printer } from "lucide-react";
import { funds, mosque, people } from "../data/seed";
import { day, fullDate, money, monthName, refNo, signed } from "../lib/format";
import { fill } from "../lib/i18n";
import { monthKeys, monthStatement } from "../lib/ledger";
import { useLedger } from "../context/LedgerContext";
import { usePrefs } from "../context/PrefsContext";
import Button from "../components/ui/Button";
import StatusChip from "../components/ui/StatusChip";

const fundName = (id, lang) => funds.find((f) => f.id === id)?.name[lang];
const personName = (id) => people.find((p) => p.id === id)?.name;

function Line({ label, value, strong = false, tone = "" }) {
  return (
    <div className={`flex items-baseline justify-between gap-4 py-2.5 ${strong ? "border-t-2 border-ink font-semibold" : "border-t border-line"}`}>
      <span>{label}</span>
      <span className={`figure ${strong ? "text-lg" : ""} ${tone}`}>{value}</span>
    </div>
  );
}

function EntryLine({ entry, lang, t }) {
  const muted = entry.status === "pending" || entry.status === "rejected";
  return (
    <li className="grid grid-cols-[1fr_auto] gap-x-4 gap-y-1 border-t border-line py-3 first:border-t-0 sm:grid-cols-[60px_130px_1fr_auto] print:grid-cols-[60px_130px_1fr_auto]">
      <span className="figure hidden text-sm text-muted sm:block print:block">{day(entry.date, lang)}</span>
      <span className="figure hidden text-sm text-muted sm:block print:block">{refNo(entry)}</span>
      <span className="min-w-0">
        <span className="block font-medium">{entry.description}</span>
        <span className="block text-sm text-muted">
          <span className="sm:hidden print:hidden">{day(entry.date, lang)} · </span>
          {entry.type === "in" ? t.from : t.paidTo} {entry.party} · {fundName(entry.fund, lang)}
        </span>
        {entry.status === "approved" && (
          <span className="block text-sm text-muted">
            {t.secondSignature}: {personName(entry.decidedBy)}
          </span>
        )}
        {muted && (
          <span className="mt-1.5 block">
            <StatusChip status={entry.status} />
          </span>
        )}
      </span>
      <span className={`figure text-right ${entry.type === "in" ? "text-approved" : ""} ${muted ? "text-muted line-through decoration-1" : ""}`}>
        {signed(entry)}
      </span>
    </li>
  );
}

export default function Statement() {
  const { month } = useParams();
  const { entries } = useLedger();
  const { t, lang } = usePrefs();

  const keys = monthKeys(entries);
  const at = keys.indexOf(month);

  if (at === -1) {
    return (
      <section className="px-5 py-24 text-center">
        <h1 className="text-3xl font-bold">{t.noMonth}</h1>
        <Button as={Link} to="/" className="mt-8">
          <ArrowLeft className="size-4" aria-hidden /> {t.backToLedger}
        </Button>
      </section>
    );
  }

  const s = monthStatement(entries, month);
  const prev = keys[at - 1];
  const next = keys[at + 1];

  return (
    <section className="px-5 pt-8 md:px-8 print:p-0">
      <div className="mx-auto max-w-[820px]">
        <div className="flex flex-wrap items-center justify-between gap-3 print:hidden">
          <Link to="/" className="inline-flex items-center gap-1.5 text-sm font-medium text-muted hover:text-ink">
            <ArrowLeft className="size-4" aria-hidden /> {t.backToLedger}
          </Link>
          <div className="flex items-center gap-2">
            <Button
              as={prev ? Link : "button"}
              to={prev ? `/statement/${prev}` : undefined}
              disabled={!prev}
              variant="secondary"
              className="size-11 px-0"
              aria-label={t.prevMonth}
            >
              <ChevronLeft className="size-[18px]" aria-hidden />
            </Button>
            <Button
              as={next ? Link : "button"}
              to={next ? `/statement/${next}` : undefined}
              disabled={!next}
              variant="secondary"
              className="size-11 px-0"
              aria-label={t.nextMonth}
            >
              <ChevronRight className="size-[18px]" aria-hidden />
            </Button>
            <Button onClick={() => window.print()}>
              <Printer className="size-4" aria-hidden /> {t.print}
            </Button>
          </div>
        </div>

        <article className="mt-6 rounded-[14px] border border-line bg-card p-6 sm:p-10 print:mt-0 print:rounded-none print:border-0 print:p-0">
          <header className="flex flex-col gap-1 border-b border-line pb-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="label text-laterite">
                {mosque.name} · {mosque.area}
              </p>
              <h1 className="mt-3 text-3xl font-bold sm:text-4xl">{monthName(month, lang)}</h1>
            </div>
            <p className="text-muted">{t.statement}</p>
          </header>

          <div className="mt-6 grid gap-8 sm:grid-cols-2 print:grid-cols-2">
            <div>
              <Line label={t.opening} value={money(s.opening)} />
              <Line label={t.moneyIn} value={`+${money(s.in)}`} tone="text-approved" />
              <Line label={t.moneyOut} value={`−${money(s.out)}`} />
              <Line label={t.closing} value={money(s.closing)} strong />
            </div>

            <div>
              <p className="label pb-2.5 text-muted">{t.byFund}</p>
              <table className="w-full text-[15px]">
                <thead className="sr-only">
                  <tr>
                    <th>{t.fund}</th>
                    <th>{t.moneyIn}</th>
                    <th>{t.moneyOut}</th>
                  </tr>
                </thead>
                <tbody>
                  {s.byFund.map((row) => (
                    <tr key={row.fund.id} className="border-t border-line">
                      <th scope="row" className="py-2.5 pr-3 text-left font-normal">
                        {row.fund.name[lang]}
                      </th>
                      <td className="figure py-2.5 text-right text-sm whitespace-nowrap text-approved">{row.in ? `+${money(row.in)}` : ""}</td>
                      <td className="figure py-2.5 pl-3 text-right text-sm whitespace-nowrap">{row.out ? `−${money(row.out)}` : ""}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <h2 className="mt-10 text-xl font-bold">{t.countedTitle}</h2>
          <ul className="mt-2">
            {s.counted.map((e) => (
              <EntryLine key={e.id} entry={e} lang={lang} t={t} />
            ))}
          </ul>

          {s.held.length > 0 && (
            <div className="mt-8 break-inside-avoid rounded-[10px] bg-sunk/60 p-4 sm:p-5 print:border print:border-line print:bg-transparent">
              <h2 className="text-lg font-bold">{t.heldTitle}</h2>
              <p className="mt-1 text-sm text-muted">{t.heldText}</p>
              <ul className="mt-2">
                {s.held.map((e) => (
                  <EntryLine key={e.id} entry={e} lang={lang} t={t} />
                ))}
              </ul>
            </div>
          )}

          <div className="mt-12 grid break-inside-avoid gap-10 sm:grid-cols-2 print:grid-cols-2">
            {[t.treasurer, t.chairman].map((role) => (
              <div key={role}>
                <div className="h-12 border-b border-ink" />
                <p className="mt-2 font-medium">{role}</p>
                <p className="text-sm text-muted">{t.signature}</p>
              </div>
            ))}
          </div>

          <p className="mt-10 border-t border-line pt-4 text-sm text-muted">{fill(t.printedOn, { date: fullDate(new Date(), lang) })}</p>
        </article>
      </div>
    </section>
  );
}
