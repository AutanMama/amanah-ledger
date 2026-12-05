import { Link, NavLink, Outlet } from "react-router-dom";
import { LockKeyhole } from "lucide-react";
import { mosque } from "../../data/seed";
import { fill } from "../../lib/i18n";
import { usePrefs } from "../../context/PrefsContext";
import Wordmark from "../brand/Wordmark";
import Relief from "../brand/Relief";
import { LangToggle, ThemeToggle } from "../ui/PrefToggles";

const navClass = ({ isActive }) =>
  `shrink-0 rounded-[6px] px-3 py-2 text-[15px] font-medium ${isActive ? "bg-sunk text-ink" : "text-muted hover:text-ink"}`;

export default function PublicLayout() {
  const { t } = usePrefs();
  return (
    <div className="flex min-h-svh flex-col">
      <header className="sticky top-0 z-40 print:hidden border-b border-line bg-page/90 px-5 backdrop-blur md:px-8">
        <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-4">
          <Link to="/" aria-label="Amanah, public ledger">
            <Wordmark />
          </Link>
          <nav className="hidden items-center gap-1 md:flex">
            <NavLink to="/" end className={navClass}>
              {t.ledger}
            </NavLink>
            <NavLink to="/zakat" className={navClass}>
              {t.zakat}
            </NavLink>
          </nav>
          <div className="flex items-center gap-2">
            <LangToggle />
            <ThemeToggle />
            <Link to="/desk" aria-label={t.committee} className="grid size-10 place-items-center rounded-[6px] bg-ink text-page sm:hidden">
              <LockKeyhole className="size-[18px]" aria-hidden />
            </Link>
            <Link
              to="/desk"
              className="hidden h-10 items-center gap-2 rounded-[6px] bg-ink px-3.5 text-sm font-semibold text-page hover:opacity-90 sm:inline-flex"
            >
              <LockKeyhole className="size-4" aria-hidden /> {t.committee}
            </Link>
          </div>
        </div>
        <nav className="-mx-5 flex gap-1 overflow-x-auto border-t border-line px-5 py-2 whitespace-nowrap md:hidden">
          <NavLink to="/" end className={navClass}>
            {t.ledger}
          </NavLink>
          <NavLink to="/zakat" className={navClass}>
            {t.zakat}
          </NavLink>
        </nav>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="mt-24 bg-kohl print:hidden px-5 text-limewash md:px-8">
        <Relief className="-mx-5 md:-mx-8" />
        <div className="mx-auto flex max-w-[1200px] flex-col gap-6 py-10 md:flex-row md:items-end md:justify-between">
          <div>
            <Wordmark />
            <p className="mt-3 max-w-md text-[15px] text-limewash/75">{fill(t.footer, { mosque: mosque.name })}</p>
          </div>
          <p className="max-w-sm text-sm text-limewash/75">{t.question}</p>
        </div>
      </footer>
    </div>
  );
}
