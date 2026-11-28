import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Lock } from "lucide-react";
import { funds, mosque } from "../../data/seed";
import { money } from "../../lib/format";
import { can, needsSecondSignature } from "../../lib/ledger";
import { useLedger } from "../../context/LedgerContext";
import { usePrefs } from "../../context/PrefsContext";
import Button from "../../components/ui/Button";

const today = () => new Date().toISOString().slice(0, 10);

function Field({ label, error, children }) {
  return (
    <label className="block">
      <span className="text-[15px] font-medium">{label}</span>
      <span className="mt-2 block">{children}</span>
      {error && <span className="mt-1.5 block text-sm text-rejected">{error}</span>}
    </label>
  );
}

function validate(f) {
  const errors = {};
  if (!f.description.trim()) errors.description = "Say what this is for.";
  if (!f.party.trim()) errors.party = f.type === "in" ? "Who gave it? Use “Anonymous” if they asked." : "Who was paid?";
  if (!(Number(f.amount) > 0)) errors.amount = "Enter an amount above ₦0.";
  if (!f.date || f.date > today()) errors.date = "Pick a date that isn't in the future.";
  return errors;
}

export default function Record() {
  const { user } = usePrefs();
  const { record } = useLedger();
  const navigate = useNavigate();
  const [form, setForm] = useState({ type: "in", fund: "general", amount: "", description: "", party: "", date: today() });
  const [errors, setErrors] = useState({});
  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  if (!can(user, "record")) {
    return (
      <div className="rounded-[10px] border border-line bg-card p-8">
        <Lock className="size-6 text-muted" aria-hidden />
        <h1 className="mt-4 text-2xl font-bold">Your role doesn't record entries</h1>
        <p className="mt-2 text-muted">Committee members approve spending, so the person who records money is always someone else.</p>
        <Button as={Link} to="/desk/approvals" variant="secondary" className="mt-6">
          Go to approvals
        </Button>
      </div>
    );
  }

  const amount = Number(form.amount) || 0;
  const held = needsSecondSignature(form.type, amount);

  function submit(e) {
    e.preventDefault();
    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length) return;
    const entry = record(user, {
      ...form,
      amount,
      description: form.description.trim(),
      party: form.party.trim(),
      receipt: form.type === "out" ? [[form.description.trim(), amount]] : null,
    });
    navigate(`/desk/entries/${entry.id}`, { state: { justRecorded: true } });
  }

  return (
    <>
      <p className="label text-laterite">Record an entry</p>
      <h1 className="mt-3 text-[32px] leading-tight font-bold sm:text-4xl">What came in or went out?</h1>

      <form onSubmit={submit} noValidate className="mt-8 grid items-start gap-6 lg:grid-cols-[1fr_300px]">
        <div className="space-y-5 rounded-[10px] border border-line bg-card p-5 sm:p-6">
          <div className="grid grid-cols-2 gap-2" role="radiogroup" aria-label="Type">
            {[
              ["in", "Money in", "Donation or collection"],
              ["out", "Money out", "A payment the mosque made"],
            ].map(([key, label, hint]) => (
              <button
                type="button"
                key={key}
                role="radio"
                aria-checked={form.type === key}
                onClick={() => setForm((f) => ({ ...f, type: key }))}
                className={`rounded-[6px] border px-4 py-3 text-left ${form.type === key ? "border-ink bg-sunk" : "border-line hover:border-muted"}`}
              >
                <span className="block font-semibold">{label}</span>
                <span className="block text-sm text-muted">{hint}</span>
              </button>
            ))}
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Amount" error={errors.amount}>
              <span className="relative block">
                <span className="figure pointer-events-none absolute inset-y-0 left-3 grid place-items-center text-muted">₦</span>
                <input
                  inputMode="numeric"
                  value={form.amount ? Number(form.amount).toLocaleString("en-NG") : ""}
                  onChange={(e) => setForm((f) => ({ ...f, amount: e.target.value.replace(/\D/g, "").slice(0, 11) }))}
                  className="field figure pl-8 text-right text-[17px]"
                  placeholder="0"
                  aria-invalid={Boolean(errors.amount)}
                />
              </span>
            </Field>
            <Field label="Date" error={errors.date}>
              <input type="date" value={form.date} max={today()} onChange={set("date")} className="field" />
            </Field>
          </div>

          <Field label="Fund">
            <select value={form.fund} onChange={set("fund")} className="field">
              {funds.map((f) => (
                <option key={f.id} value={f.id}>
                  {f.name.en}
                </option>
              ))}
            </select>
          </Field>

          <Field label="What is it for?" error={errors.description}>
            <input
              value={form.description}
              onChange={set("description")}
              className="field"
              placeholder={form.type === "in" ? "Jumu'ah collection" : "Roofing sheets, 40 pieces"}
              aria-invalid={Boolean(errors.description)}
            />
          </Field>

          <Field label={form.type === "in" ? "Given by" : "Paid to"} error={errors.party}>
            <input
              value={form.party}
              onChange={set("party")}
              className="field"
              placeholder={form.type === "in" ? "Congregation" : "Supplier's name"}
              aria-invalid={Boolean(errors.party)}
            />
          </Field>
        </div>

        <aside className="rounded-[10px] border border-line bg-card p-5 lg:sticky lg:top-10">
          <p className="label text-muted">What happens next</p>
          <p className="mt-3 text-[15px]">
            {form.type === "in"
              ? "Money in is posted straight to the public ledger with your name."
              : held
                ? `Above ${money(mosque.approvalLimit)}, so it's held until another committee member approves it. It won't count in the totals until then.`
                : `Up to ${money(mosque.approvalLimit)}, so it's posted with your signature alone.`}
          </p>
          {held && <p className="label mt-4 inline-block rounded-[4px] bg-pending/12 px-2 py-1.5 text-pending">◷ Needs a second signature</p>}
          <Button type="submit" className="mt-5 w-full">
            {held ? "Send for approval" : "Post entry"}
          </Button>
        </aside>
      </form>
    </>
  );
}
