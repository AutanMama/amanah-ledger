import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { people } from "../data/seed";
import { strings } from "../lib/i18n";

const PrefsContext = createContext(null);

function read(key, fallback) {
  try {
    return localStorage.getItem(key) || fallback;
  } catch {
    return fallback;
  }
}

function write(key, value) {
  try {
    if (value) localStorage.setItem(key, value);
    else localStorage.removeItem(key);
  } catch {
    // Storage can be blocked; the choice still holds for this visit.
  }
}

// Theme, language and the signed-in committee member.
export function PrefsProvider({ children }) {
  const [theme, setTheme] = useState(() => read("amanah-theme", "light"));
  const [lang, setLang] = useState(() => read("amanah-lang", "en"));
  const [userId, setUserId] = useState(() => read("amanah-user", ""));

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme === "dark" ? "#14110F" : "#F6F5F1");
    write("amanah-theme", theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = lang;
    write("amanah-lang", lang);
  }, [lang]);

  useEffect(() => write("amanah-user", userId), [userId]);

  const value = useMemo(
    () => ({
      theme,
      toggleTheme: () => setTheme((t) => (t === "dark" ? "light" : "dark")),
      lang,
      setLang,
      t: strings[lang],
      user: people.find((p) => p.id === userId) || null,
      signIn: setUserId,
      signOut: () => setUserId(""),
    }),
    [theme, lang, userId],
  );

  return <PrefsContext.Provider value={value}>{children}</PrefsContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function usePrefs() {
  return useContext(PrefsContext);
}

// The committee desk is English only, whatever the public pages are set to.
export function EnglishOnly({ children }) {
  const prefs = usePrefs();
  const value = useMemo(() => ({ ...prefs, lang: "en", t: strings.en }), [prefs]);
  return <PrefsContext.Provider value={value}>{children}</PrefsContext.Provider>;
}
