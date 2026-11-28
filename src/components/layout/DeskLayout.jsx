import { Link, NavLink, Navigate, Outlet, useLocation } from "react-router-dom";
import { ClipboardCheck, ExternalLink, LayoutGrid, LogOut, PenLine, RotateCcw, ScrollText } from "lucide-react";
import { mosque, ROLE_LABEL } from "../../data/seed";
import { approvalBlock } from "../../lib/ledger";
import { useLedger } from "../../context/LedgerContext";
import { EnglishOnly, usePrefs } from "../../context/PrefsContext";
import Wordmark from "../brand/Wordmark";
import { ThemeToggle } from "../ui/PrefToggles";

const LINKS = [
  ["/desk", "Overview", LayoutGrid, true],
  ["/desk/approvals", "Approvals", ClipboardCheck],
  ["/desk/record", "Record an entry", PenLine],
  ["/desk/audit", "Audit trail", ScrollText],
];

export default function DeskLayout() {
  const { user, signOut } = usePrefs();
  const { entries, reset } = useLedger();
  const location = useLocation();

  if (!user) return <Navigate to="/desk/sign-in" replace state={{ from: location.pathname }} />;

  const forYou = entries.filter((e) => e.status === "pending" && !approvalBlock(user, e)).length;

  return (
    <EnglishOnly>
      <div className="min-h-svh md:grid md:grid-cols-[260px_1fr]">
        <aside className="border-b border-line bg-card md:sticky md:top-0 md:flex md:h-svh md:flex-col md:border-r md:border-b-0">
          <div className="flex items-center justify-between gap-3 px-5 py-4 md:block md:px-6 md:py-6">
            <Link to="/desk" aria-label="Committee desk overview">
              <Wordmark />
            </Link>
            <p className="label hidden text-muted md:mt-3 md:block">{mosque.name} · Committee desk</p>
            <div className="md:hidden">
              <ThemeToggle />
            </div>
          </div>

          <nav className="flex gap-1 overflow-x-auto px-3 pb-3 md:flex-col md:px-3 md:pb-0">
            {LINKS.map(([to, label, Icon, end]) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                className={({ isActive }) =>
                  `flex shrink-0 items-center gap-3 rounded-[6px] px-3 py-2.5 text-[15px] font-medium ${isActive ? "bg-sunk text-ink" : "text-muted hover:text-ink"}`
                }
              >
                <Icon className="size-[18px]" aria-hidden />
                {label}
                {to === "/desk/approvals" && forYou > 0 && (
                  <span className="figure ml-auto rounded-[4px] bg-laterite px-1.5 py-0.5 text-xs text-on-laterite">{forYou}</span>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="mt-auto hidden space-y-1 border-t border-line p-3 md:block">
            <Link to="/" className="flex items-center gap-3 rounded-[6px] px-3 py-2.5 text-sm text-muted hover:text-ink">
              <ExternalLink className="size-4" aria-hidden /> Public ledger
            </Link>
            <button onClick={reset} className="flex w-full items-center gap-3 rounded-[6px] px-3 py-2.5 text-sm text-muted hover:text-ink">
              <RotateCcw className="size-4" aria-hidden /> Reset demo data
            </button>
            <div className="mt-2 flex items-center justify-between gap-2 rounded-[6px] bg-sunk px-3 py-3">
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold">{user.name}</p>
                <p className="text-xs text-muted">{ROLE_LABEL[user.role]}</p>
              </div>
              <div className="flex gap-1">
                <ThemeToggle />
                <button onClick={signOut} className="grid size-10 place-items-center rounded-[6px] border border-line hover:bg-card" aria-label="Sign out">
                  <LogOut className="size-[18px]" />
                </button>
              </div>
            </div>
          </div>
        </aside>

        <main className="px-5 py-8 md:px-10 md:py-10">
          <div className="mx-auto max-w-[960px]">
            <Outlet />
          </div>
          <div className="mt-12 flex items-center justify-between border-t border-line pt-5 text-sm text-muted md:hidden">
            <span>
              {user.name} · {ROLE_LABEL[user.role]}
            </span>
            <button onClick={signOut} className="font-semibold text-ink">
              Sign out
            </button>
          </div>
        </main>
      </div>
    </EnglishOnly>
  );
}
