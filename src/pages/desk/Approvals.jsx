import { useState } from "react";
import { mosque } from "../../data/seed";
import { money } from "../../lib/format";
import { newestFirst } from "../../lib/ledger";
import { useLedger } from "../../context/LedgerContext";
import DeskEntryList from "../../components/ledger/DeskEntryList";

const TABS = [
  ["pending", "Pending"],
  ["approved", "Approved"],
  ["rejected", "Rejected"],
];

export default function Approvals() {
  const { entries } = useLedger();
  const [tab, setTab] = useState("pending");
  const list = entries.filter((e) => e.status === tab).sort(newestFirst);

  return (
    <>
      <p className="label text-laterite">Approvals</p>
      <h1 className="mt-3 text-[32px] leading-tight font-bold sm:text-4xl">Second signatures</h1>
      <p className="mt-3 max-w-2xl text-muted">
        Spending above {money(mosque.approvalLimit)} is held here until a committee member who didn't record it approves or rejects it.
      </p>
      <div className="mt-8 mb-4 flex gap-1 border-b border-line" role="tablist">
        {TABS.map(([key, label]) => {
          const count = entries.filter((e) => e.status === key).length;
          return (
            <button
              key={key}
              role="tab"
              aria-selected={tab === key}
              onClick={() => setTab(key)}
              className={`-mb-px border-b-2 px-3 pb-3 text-[15px] font-semibold ${tab === key ? "border-laterite text-ink" : "border-transparent text-muted hover:text-ink"}`}
            >
              {label} <span className="figure text-sm text-muted">{count}</span>
            </button>
          );
        })}
      </div>
      <DeskEntryList entries={list} empty={`No ${tab} entries.`} />
    </>
  );
}
