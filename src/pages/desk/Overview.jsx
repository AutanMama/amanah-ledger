import { Link } from "react-router-dom";
import { ArrowRight, PenLine } from "lucide-react";
import { mosque } from "../../data/seed";
import { money } from "../../lib/format";
import { approvalBlock, can, newestFirst, totals } from "../../lib/ledger";
import { useLedger } from "../../context/LedgerContext";
import { usePrefs } from "../../context/PrefsContext";
import Button from "../../components/ui/Button";
import DeskEntryList from "../../components/ledger/DeskEntryList";

function Stat({ label, value, tone = "" }) {
  return (
    <div className="rounded-[10px] border border-line bg-card p-5">
      <p className="label text-muted">{label}</p>
      <p className={`figure mt-3 text-2xl leading-none ${tone}`}>{value}</p>
    </div>
  );
}

export default function Overview() {
  const { user } = usePrefs();
  const { entries } = useLedger();
  const sum = totals(entries);
  const pending = entries.filter((e) => e.status === "pending");
  const forYou = pending.filter((e) => !approvalBlock(user, e));
  const recent = [...entries].sort(newestFirst).slice(0, 6);
  const short = user.name.split(" ").slice(0, 2).join(" ");

  return (
    <>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="label text-laterite">Committee desk</p>
          <h1 className="mt-3 text-[32px] leading-tight font-bold sm:text-4xl">As-salamu alaikum, {short}.</h1>
        </div>
        {can(user, "record") && (
          <Button as={Link} to="/desk/record">
            <PenLine className="size-4" aria-hidden /> Record an entry
          </Button>
        )}
      </div>

      <div className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Stat label="Balance" value={money(sum.in - sum.out)} />
        <Stat label="Received" value={`+${money(sum.in)}`} tone="text-approved" />
        <Stat label="Spent" value={`−${money(sum.out)}`} />
        <Stat label="Awaiting approval" value={money(pending.reduce((s, e) => s + e.amount, 0))} tone="text-pending" />
      </div>

      <section className="mt-10">
        <div className="mb-3 flex items-baseline justify-between gap-4">
          <h2 className="text-xl font-bold">{can(user, "approve") ? "Waiting for your signature" : "Waiting for a second signature"}</h2>
          <Link to="/desk/approvals" className="inline-flex items-center gap-1 text-sm font-semibold text-laterite">
            All approvals <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
        {!can(user, "approve") && (
          <p className="mb-3 text-sm text-muted">Spending above {money(mosque.approvalLimit)} waits here until a committee member signs it off.</p>
        )}
        <DeskEntryList entries={can(user, "approve") ? forYou : pending} empty="Nothing is waiting. Every entry has its signatures." />
      </section>

      <section className="mt-10">
        <h2 className="mb-3 text-xl font-bold">Latest entries</h2>
        <DeskEntryList entries={recent} />
      </section>
    </>
  );
}
