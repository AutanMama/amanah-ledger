# Amanah

A mosque's money, in the open. Amanah gives the jama'a a public ledger of every donation and expense, and gives the committee a desk where spending above a limit needs a second signature before it counts.

## What it does

- **Public ledger** (no login): totals, fund appeals with progress, and every entry by month with its receipt and signatures. English and Hausa.
- **Monthly statements:** each month in the ledger has a statement page with the opening balance, money in and out by fund, the closing balance and every entry, plus signature lines. It prints cleanly (or saves as a PDF) for the mosque notice board.
- **Two signatures for money out:** expenses above ₦50,000 are held as pending until a committee member approves or rejects them. Nobody can approve an entry they recorded, and a rejection needs a reason that is shown publicly.
- **Roles:** treasurer and secretary record; committee members approve; the chairman can do both, never on his own entries.
- **Audit trail:** every recording and decision, with name, role and time.
- **Zakat calculator** in naira, using the 85 g gold nisab.

## Stack

React 19, Vite, Tailwind CSS v4, React Router, Framer Motion. Data is demo data kept in the browser (localStorage); "Reset demo data" in the desk restores it.

## Run it

```bash
npm install
npm run dev
```

Brand rules (colour, type, spacing, components) are in [BRAND.md](BRAND.md).

## Note

The zakat calculator follows the common gold-based method. Scholars differ on some details; check with a qualified scholar before relying on it.
