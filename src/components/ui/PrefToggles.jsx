import { Moon, Sun } from "lucide-react";
import { usePrefs } from "../../context/PrefsContext";

export function ThemeToggle() {
  const { theme, toggleTheme } = usePrefs();
  const dark = theme === "dark";
  return (
    <button
      onClick={toggleTheme}
      className="grid size-10 place-items-center rounded-[6px] border border-line text-ink hover:bg-sunk"
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
    >
      {dark ? <Sun className="size-[18px]" /> : <Moon className="size-[18px]" />}
    </button>
  );
}

export function LangToggle() {
  const { lang, setLang } = usePrefs();
  return (
    <div className="flex h-10 rounded-[6px] border border-line p-1" role="group" aria-label="Language">
      {[
        ["en", "EN", "English"],
        ["ha", "HA", "Hausa"],
      ].map(([code, short, name]) => (
        <button
          key={code}
          onClick={() => setLang(code)}
          aria-pressed={lang === code}
          aria-label={name}
          className={`rounded-[4px] px-2.5 text-xs font-semibold tracking-wider ${lang === code ? "bg-ink text-page" : "text-muted hover:text-ink"}`}
        >
          {short}
        </button>
      ))}
    </div>
  );
}
