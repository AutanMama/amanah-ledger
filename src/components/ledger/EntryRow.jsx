import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { funds } from "../../data/seed";
import { day, refNo, signed } from "../../lib/format";
import { usePrefs } from "../../context/PrefsContext";
import StatusChip from "../ui/StatusChip";
import Receipt from "./Receipt";
import SignaturePair from "./SignaturePair";

const fundName = (id, lang) => funds.find((f) => f.id === id)?.name[lang];

export default function EntryRow({ entry }) {
  const { t, lang } = usePrefs();
  const [open, setOpen] = useState(false);
  const muted = entry.status === "pending" || entry.status === "rejected";

  return (
    <li className="border-t border-line first:border-t-0">
      <button
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="grid w-full grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1.5 px-4 py-3.5 text-left hover:bg-sunk/50 md:grid-cols-[64px_150px_1fr_150px_140px_24px] md:px-5"
      >
        <span className="figure hidden text-sm text-muted md:block">{day(entry.date, lang)}</span>
        <span className="figure hidden text-sm text-muted md:block">{refNo(entry)}</span>
        <span className="min-w-0">
          <span className="block truncate font-medium">{entry.description}</span>
          <span className="block truncate text-sm text-muted">
            <span className="md:hidden">{day(entry.date, lang)} · </span>
            {entry.type === "in" ? t.from : t.paidTo} {entry.party} · {fundName(entry.fund, lang)}
          </span>
        </span>
        <span className="hidden md:block">{entry.status !== "posted" && <StatusChip status={entry.status} />}</span>
        <span className={`figure text-right ${entry.type === "in" ? "text-approved" : ""} ${muted ? "text-muted line-through decoration-1" : ""}`}>
          {signed(entry)}
        </span>
        <ChevronDown className={`hidden size-4 text-muted transition md:block ${open ? "rotate-180" : ""}`} aria-hidden />
        {entry.status !== "posted" && (
          <span className="md:hidden">
            <StatusChip status={entry.status} />
          </span>
        )}
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="grid gap-6 px-4 pt-1 pb-6 md:grid-cols-[1fr_320px] md:px-5 md:pl-[234px]">
              <div className="space-y-4">
                <p className="figure text-sm text-muted md:hidden">{refNo(entry)}</p>
                <SignaturePair entry={entry} />
                {entry.note && (
                  <p className="rounded-[6px] border-l-4 border-rejected bg-rejected/8 px-3 py-2 text-sm">&ldquo;{entry.note}&rdquo;</p>
                )}
              </div>
              <Receipt entry={entry} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
}
