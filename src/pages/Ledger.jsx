import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FileText } from "lucide-react";
import { funds, mosque } from "../data/seed";
import { money, monthName } from "../lib/format";
import { fill } from "../lib/i18n";
import { groupByMonth, newestFirst, totals } from "../lib/ledger";
import { useLedger } from "../context/LedgerContext";
import { usePrefs } from "../context/PrefsContext";
import FundCard from "../components/funds/FundCard";
import EntryRow from "../components/ledger/EntryRow";
import Relief from "../components/brand/Relief";

function Figure({ label, value, tone = "" }) {
  return (
    <div className="flex items-baseline justify-between gap-4 sm:block">
      <p className="label text-muted">{label}</p>
      <p className={`figure text-[22px] leading-none sm:mt-2.5 sm:text-[26px] lg:text-3xl ${tone}`}>{value}</p>
    </div>
  );
}

function Segmented({ value, onChange, options }) {
  return (
    <div className="flex rounded-[6px] border border-line bg-card p-1" role="group">
      {options.map(([key, label]) => (
        <button
          key={key}
          onClick={() => onChange(key)}
          aria-pressed={value === key}
          className={`h-9 rounded-[4px] px-3 text-sm font-medium ${value === key ? "bg-ink text-page" : "text-muted hover:text-ink"}`}
        >
          {label}
        </button>
      ))}
    </div>
  );
}

export default function Ledger() {
  const { entries } = useLedger();
  const { t, lang } = usePrefs();
  const [type, setType] = useState("all");
  const [fund, setFund] = useState("all");

  const sum = totals(entries);
  const pendingCount = entries.filter((e) => e.status === "pending").length;

  const months = useMemo(() => {
    const shown = entries
      .filter((e) => (type === "all" || e.type === type) && (fund === "all" || e.fund === fund))
      .sort(newestFirst);
    return groupByMonth(shown);
  }, [entries, type, fund]);

  return (
    <>
      <section className="px-5 md:px-8">
        <div className="mx-auto grid max-w-[1200px] gap-10 pt-10 md:pt-14 lg:grid-cols-[1fr_420px] lg:gap-14">
          <div className="flex flex-col lg:py-6">
            <p className="arabic w-fit text-[28px] leading-none text-muted">بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</p>
            <p className="label mt-8 text-laterite">
              {mosque.name} · {mosque.area}
            </p>
            <motion.h1
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mt-4 text-[44px] leading-[0.98] font-bold sm:text-[56px] lg:text-[64px]"
            >
              {t.heroTitle}
            </motion.h1>
            <p className="mt-5 max-w-xl text-lg text-muted">{fill(t.heroText, { limit: money(mosque.approvalLimit) })}</p>

            <div className="pt-10">
              <div className="grid gap-4 rounded-[10px] border border-line bg-card p-5 sm:grid-cols-3 sm:gap-6 sm:p-6">
                <Figure label={t.received} value={`+${money(sum.in)}`} tone="text-approved" />
                <Figure label={t.spent} value={`−${money(sum.out)}`} />
                <div className="border-t border-line pt-4 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-6">
                  <Figure label={t.balance} value={money(sum.in - sum.out)} />
                </div>
              </div>
              <p className="mt-3 text-sm text-muted">{t.sinceSept}</p>
            </div>
          </div>

          <motion.figure
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7 }}
            className="relative hidden min-h-[460px] overflow-hidden rounded-[14px] lg:block"
          >
            <img src="/photos/domes.webp" alt="Gold domes and minarets of a mosque in Abuja" className="absolute inset-0 h-full w-full object-cover" />
          </motion.figure>
        </div>
      </section>

      <Relief className="mx-auto mt-16 max-w-[1200px]" />

      <section className="px-5 pt-14 md:px-8" aria-labelledby="funds">
        <div className="mx-auto max-w-[1200px]">
          <h2 id="funds" className="text-2xl font-bold sm:text-[28px]">
            {t.funds}
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {funds
              .filter((f) => f.target)
              .map((f) => (
                <FundCard key={f.id} fund={f} entries={entries} />
              ))}
          </div>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {funds
              .filter((f) => !f.target)
              .map((f) => (
                <FundCard key={f.id} fund={f} entries={entries} />
              ))}
          </div>
        </div>
      </section>

      <section className="px-5 pt-20 md:px-8" aria-labelledby="entries">
        <div className="mx-auto max-w-[1200px]">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 id="entries" className="text-2xl font-bold sm:text-[28px]">
                {t.entries}
              </h2>
              {pendingCount > 0 && <p className="mt-1.5 text-sm text-muted">{t.notCounted}</p>}
            </div>
            <div className="flex flex-wrap gap-2">
              <Segmented
                value={type}
                onChange={setType}
                options={[
                  ["all", t.all],
                  ["in", t.moneyIn],
                  ["out", t.moneyOut],
                ]}
              />
              <select value={fund} onChange={(e) => setFund(e.target.value)} className="field h-11 w-auto pr-8 text-sm" aria-label={t.allFunds}>
                <option value="all">{t.allFunds}</option>
                {funds.map((f) => (
                  <option key={f.id} value={f.id}>
                    {f.name[lang]}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {months.length === 0 && <p className="mt-8 rounded-[10px] border border-dashed border-line p-8 text-center text-muted">{t.noEntries}</p>}

          {months.map(([key, list]) => {
            const m = totals(list);
            return (
              <div key={key} className="mt-8">
                <div className="mb-2 flex items-baseline justify-between gap-4 px-1">
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <h3 className="text-lg font-semibold">{monthName(key, lang)}</h3>
                    <Link
                      to={`/statement/${key}`}
                      className="inline-flex items-center gap-1 text-sm font-medium text-laterite underline-offset-4 hover:underline"
                    >
                      <FileText className="size-3.5" aria-hidden /> {t.statementLink}
                    </Link>
                  </div>
                  <p className="figure text-sm text-muted">
                    <span className="text-approved">+{money(m.in)}</span> · −{money(m.out)}
                  </p>
                </div>
                <ul className="overflow-hidden rounded-[10px] border border-line bg-card">
                  {list.map((e) => (
                    <EntryRow key={e.id} entry={e} />
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}
