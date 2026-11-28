import { money } from "../../lib/format";
import { fundTotals } from "../../lib/ledger";
import { usePrefs } from "../../context/PrefsContext";
import Progress from "../ui/Progress";

export default function FundCard({ fund, entries }) {
  const { t, lang } = usePrefs();
  const { in: raised, out: spent } = fundTotals(entries, fund.id);
  const done = fund.target && raised >= fund.target;

  return (
    <article className="flex flex-col overflow-hidden rounded-[10px] border border-line bg-card">
      {fund.photo && <img src={fund.photo} alt="" loading="lazy" className="h-44 w-full object-cover" style={{ objectPosition: fund.focus || "center" }} />}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-lg leading-snug font-semibold">{fund.name[lang]}</h3>
          {fund.target && (
            <span className={`label shrink-0 rounded-[4px] px-2 py-1.5 ${done ? "bg-approved/12 text-approved" : "bg-sunk text-muted"}`}>
              {done ? t.completed : t.ongoing}
            </span>
          )}
        </div>
        <p className="mt-1.5 text-sm text-muted">{fund.about[lang]}</p>
        <div className="mt-auto pt-5">
          {fund.target ? (
            <>
              <p className="mb-2 flex flex-wrap items-baseline justify-between gap-x-3 text-sm">
                <span>
                  <span className="figure text-base text-ink">{money(raised)}</span> <span className="text-muted">{t.raised}</span>
                </span>
                <span className="text-muted">
                  {t.of} <span className="figure">{money(fund.target)}</span>
                </span>
              </p>
              <Progress value={raised} max={fund.target} label={fund.name[lang]} />
            </>
          ) : (
            <dl className="grid gap-2.5 border-t border-line pt-4 text-sm sm:grid-cols-3 sm:gap-3">
              <div className="flex items-baseline justify-between gap-3 sm:block">
                <dt className="label text-muted">{t.received}</dt>
                <dd className="figure text-base sm:mt-2 text-approved">+{money(raised)}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-3 sm:block">
                <dt className="label text-muted">{t.spent}</dt>
                <dd className="figure text-base sm:mt-2">−{money(spent)}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-3 sm:block">
                <dt className="label text-muted">{t.balance}</dt>
                <dd className="figure text-base sm:mt-2">{money(raised - spent)}</dd>
              </div>
            </dl>
          )}
        </div>
      </div>
    </article>
  );
}
