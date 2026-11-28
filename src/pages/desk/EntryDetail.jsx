import { useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Check, Lock, X } from "lucide-react";
import { funds, people } from "../../data/seed";
import { dateTime, day, refNo, signed } from "../../lib/format";
import { approvalBlock } from "../../lib/ledger";
import { useLedger } from "../../context/LedgerContext";
import { usePrefs } from "../../context/PrefsContext";
import Button from "../../components/ui/Button";
import StatusChip from "../../components/ui/StatusChip";
import SignaturePair from "../../components/ledger/SignaturePair";
import Receipt from "../../components/ledger/Receipt";

const nameOf = (id) => people.find((p) => p.id === id)?.name;
const ACTION = { recorded: "recorded this entry", approved: "approved it", rejected: "rejected it" };

function Decision({ entry, user }) {
  const { decide } = useLedger();
  const [note, setNote] = useState("");
  const [error, setError] = useState("");
  const blocked = approvalBlock(user, entry);

  if (blocked) {
    return (
      <div className="flex gap-3 rounded-[6px] bg-sunk px-4 py-3.5 text-[15px]">
        <Lock className="mt-0.5 size-[18px] shrink-0 text-muted" aria-hidden />
        <p>{blocked}</p>
      </div>
    );
  }

  function reject() {
    if (!note.trim()) return setError("Say why, so the treasurer knows what to fix.");
    decide(user, entry.id, "rejected", note.trim());
  }

  return (
    <div>
      <label className="block">
        <span className="text-[15px] font-medium">Note</span>
        <span className="block text-sm text-muted">Needed if you reject. It's shown on the public ledger.</span>
        <textarea
          value={note}
          onChange={(e) => {
            setNote(e.target.value);
            setError("");
          }}
          rows={2}
          className="field mt-2 h-auto py-2.5"
        />
      </label>
      {error && <p className="mt-1.5 text-sm text-rejected">{error}</p>}
      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted">Your name goes on this entry and in the audit trail.</p>
        <div className="flex gap-2">
          <Button variant="secondary" onClick={reject}>
            <X className="size-4" aria-hidden /> Reject
          </Button>
          <Button variant="approve" onClick={() => decide(user, entry.id, "approved", note.trim())}>
            <Check className="size-4" aria-hidden /> Approve
          </Button>
        </div>
      </div>
    </div>
  );
}

export default function EntryDetail() {
  const { id } = useParams();
  const { user } = usePrefs();
  const { entries, audit } = useLedger();
  const justRecorded = useLocation().state?.justRecorded;
  const entry = entries.find((e) => e.id === Number(id));

  if (!entry) {
    return (
      <div className="py-16 text-center">
        <p className="text-muted">There's no entry with that number.</p>
        <Link to="/desk" className="mt-3 inline-block font-semibold text-laterite">
          Back to the desk
        </Link>
      </div>
    );
  }

  const history = audit.filter((a) => a.entry === entry.id);

  return (
    <>
      <Link to="/desk/approvals" className="mb-6 inline-flex items-center gap-1.5 text-sm text-muted hover:text-ink">
        <ArrowLeft className="size-4" aria-hidden /> Approvals
      </Link>

      {justRecorded && (
        <motion.p initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} className="mb-4 rounded-[6px] bg-approved/12 px-4 py-3 text-[15px] text-approved">
          {entry.status === "pending" ? "Recorded and sent for a second signature." : "Recorded and posted to the public ledger."}
        </motion.p>
      )}

      <article className="overflow-hidden rounded-[14px] border border-line bg-card">
        <header className="flex flex-wrap items-start justify-between gap-4 border-b border-line px-5 py-5 sm:px-8">
          <div>
            <p className="figure text-sm text-muted">{refNo(entry)}</p>
            <h1 className="mt-2 text-2xl leading-tight font-bold sm:text-[28px]">{entry.description}</h1>
            <p className="mt-1.5 text-muted">
              {entry.type === "in" ? "From" : "Paid to"} {entry.party} · {funds.find((f) => f.id === entry.fund)?.name.en} · {day(entry.date)}
            </p>
          </div>
          <div className="text-right">
            <p className={`figure text-[28px] leading-none ${entry.type === "in" ? "text-approved" : ""}`}>{signed(entry)}</p>
            <div className="mt-3">
              <StatusChip status={entry.status} />
            </div>
          </div>
        </header>

        <div className="grid gap-8 px-5 py-6 sm:px-8 md:grid-cols-[1fr_300px]">
          <div className="space-y-6">
            <SignaturePair entry={entry} />
            {entry.note && <p className="rounded-[6px] border-l-4 border-line bg-sunk px-3 py-2 text-[15px]">&ldquo;{entry.note}&rdquo;</p>}
          </div>
          <Receipt entry={entry} />
        </div>

        {entry.status === "pending" && (
          <section className="border-t border-line bg-sunk/40 px-5 py-6 sm:px-8" aria-label="Second signature">
            <p className="label mb-4">Second signature</p>
            <Decision entry={entry} user={user} />
          </section>
        )}
      </article>

      <section className="mt-8" aria-labelledby="history">
        <h2 id="history" className="label mb-3">
          History
        </h2>
        <ol className="overflow-hidden rounded-[10px] border border-line bg-card">
          {history.map((h, i) => (
            <li key={i} className="grid grid-cols-[1fr] gap-1 border-t border-line px-5 py-3 text-[15px] first:border-t-0 sm:grid-cols-[150px_1fr]">
              <span className="figure text-sm text-muted">{dateTime(h.time)}</span>
              <span>
                <span className="font-semibold">{nameOf(h.actor)}</span> {ACTION[h.action]}.
              </span>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
