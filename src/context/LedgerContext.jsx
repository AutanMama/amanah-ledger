import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { seedAudit, seedEntries } from "../data/seed";
import { approvalBlock, can, needsSecondSignature } from "../lib/ledger";

const KEY = "amanah-ledger-v1";
const LedgerContext = createContext(null);

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    if (saved?.entries && saved?.audit) return saved;
  } catch {
    // Fall back to the demo data below.
  }
  return { entries: seedEntries, audit: seedAudit };
}

export function LedgerProvider({ children }) {
  const [state, setState] = useState(load);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch {
      // Private windows may refuse storage; the demo still works for this visit.
    }
  }, [state]);

  const record = useCallback(
    (person, form) => {
      if (!can(person, "record")) throw new Error("Your role can't record entries.");
      const now = new Date().toISOString();
      const created = {
        id: Math.max(...state.entries.map((e) => e.id)) + 1,
        ...form,
        recordedBy: person.id,
        recordedAt: now,
        status: needsSecondSignature(form.type, form.amount) ? "pending" : "posted",
        decidedBy: null,
        decidedAt: null,
        note: "",
      };
      setState((s) => ({
        entries: [...s.entries, created],
        audit: [...s.audit, { time: now, actor: person.id, action: "recorded", entry: created.id }],
      }));
      return created;
    },
    [state.entries],
  );

  const decide = useCallback((person, id, decision, note = "") => {
    setState((s) => {
      const entry = s.entries.find((e) => e.id === id);
      // The same rule the screen shows is enforced here, so it can't be skipped.
      if (!entry || entry.status !== "pending" || approvalBlock(person, entry)) return s;
      const now = new Date().toISOString();
      return {
        entries: s.entries.map((e) => (e.id === id ? { ...e, status: decision, decidedBy: person.id, decidedAt: now, note } : e)),
        audit: [...s.audit, { time: now, actor: person.id, action: decision, entry: id, note }],
      };
    });
  }, []);

  const reset = useCallback(() => setState({ entries: seedEntries, audit: seedAudit }), []);

  const value = useMemo(() => ({ ...state, record, decide, reset }), [state, record, decide, reset]);
  return <LedgerContext.Provider value={value}>{children}</LedgerContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useLedger() {
  return useContext(LedgerContext);
}
