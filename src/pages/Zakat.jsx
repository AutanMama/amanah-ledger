import { useState } from "react";
import { money } from "../lib/format";
import { zakatStrings } from "../lib/i18n";
import { usePrefs } from "../context/PrefsContext";

const NISAB_GRAMS = 85;
const RATE = 0.025;

function MoneyInput({ label, hint, value, onChange }) {
  return (
    <label className="block">
      <span className="text-[15px] font-medium">{label}</span>
      {hint && <span className="mt-0.5 block text-sm text-muted">{hint}</span>}
      <span className="relative mt-2 block">
        <span className="figure pointer-events-none absolute inset-y-0 left-3 grid place-items-center text-muted">₦</span>
        <input
          inputMode="numeric"
          value={value ? Number(value).toLocaleString("en-NG") : ""}
          onChange={(e) => onChange(e.target.value.replace(/\D/g, "").slice(0, 13))}
          placeholder="0"
          className="field figure pl-8 text-right text-[17px]"
        />
      </span>
    </label>
  );
}

export default function Zakat() {
  const { lang } = usePrefs();
  const z = zakatStrings[lang];
  const [v, setV] = useState({ cash: "", gold: "", business: "", owed: "", debts: "", goldPrice: "165000" });
  const set = (key) => (value) => setV((s) => ({ ...s, [key]: value }));
  const n = (key) => Number(v[key]) || 0;

  const net = Math.max(0, n("cash") + n("gold") + n("business") + n("owed") - n("debts"));
  const nisab = n("goldPrice") * NISAB_GRAMS;
  const liable = nisab > 0 && net >= nisab;
  const due = liable ? net * RATE : 0;

  return (
    <section className="px-5 pt-10 md:px-8 md:pt-14">
      <div className="mx-auto max-w-[1200px]">
        <p className="label text-laterite">{z.eyebrow}</p>
        <h1 className="mt-4 max-w-2xl text-[40px] leading-[1.02] font-bold sm:text-[52px]">{z.title}</h1>
        <p className="mt-4 max-w-2xl text-lg text-muted">{z.intro}</p>

        <div className="mt-10 grid items-start gap-8 lg:grid-cols-[1fr_400px]">
          <div className="space-y-8">
            <fieldset className="rounded-[10px] border border-line bg-card p-5 sm:p-6">
              <legend className="label px-1 text-muted">{z.have}</legend>
              <div className="grid gap-5 sm:grid-cols-2">
                <MoneyInput label={z.cash} value={v.cash} onChange={set("cash")} />
                <MoneyInput label={z.gold} value={v.gold} onChange={set("gold")} />
                <MoneyInput label={z.business} value={v.business} onChange={set("business")} />
                <MoneyInput label={z.owed} value={v.owed} onChange={set("owed")} />
              </div>
            </fieldset>
            <div className="grid gap-8 sm:grid-cols-2">
              <fieldset className="rounded-[10px] border border-line bg-card p-5 sm:p-6">
                <legend className="label px-1 text-muted">{z.oweTitle}</legend>
                <MoneyInput label={z.debts} value={v.debts} onChange={set("debts")} />
              </fieldset>
              <fieldset className="rounded-[10px] border border-line bg-card p-5 sm:p-6">
                <legend className="label px-1 text-muted">{z.nisabTitle}</legend>
                <MoneyInput label={z.goldPrice} hint={z.goldPriceHint} value={v.goldPrice} onChange={set("goldPrice")} />
              </fieldset>
            </div>
          </div>

          <aside className="overflow-hidden rounded-[14px] bg-kohl text-limewash lg:sticky lg:top-24" aria-live="polite">
            <div className="p-6">
              <dl className="space-y-4 text-[15px]">
                <div className="flex justify-between gap-4">
                  <dt className="text-limewash/75">{z.net}</dt>
                  <dd className="figure">{money(net)}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-limewash/75">{z.nisab}</dt>
                  <dd className="figure">{money(nisab)}</dd>
                </div>
              </dl>
              <div className="mt-6 border-t border-limewash/15 pt-6">
                <p className="label text-clay">{z.due}</p>
                <p className="figure mt-3 text-[40px] leading-none">{money(due)}</p>
                <p className="mt-4 text-[15px] text-limewash/85">{liable ? z.above : z.below}</p>
                {liable && <p className="mt-2 text-sm text-limewash/70">{z.hawl}</p>}
              </div>
            </div>
            <div className="border-t border-limewash/15 bg-limewash/5 p-6">
              <p className="font-semibold">{z.pay}</p>
              <p className="mt-1 text-sm text-limewash/75">{z.payText}</p>
            </div>
          </aside>
        </div>

        <p className="mt-8 max-w-3xl rounded-[6px] border-l-4 border-laterite bg-card px-4 py-3 text-sm text-muted">{z.scholar}</p>
      </div>
    </section>
  );
}
