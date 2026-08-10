import { useCallback, useEffect, useState } from "react";

export type ThemeMode = "dark" | "light";

const KEY = "debately-theme";

function apply(mode: ThemeMode) {
  const root = document.documentElement;
  root.classList.toggle("light", mode === "light");
  root.classList.toggle("dark", mode === "dark");
  root.style.colorScheme = mode;
}

/** Single source of truth for the app theme (dark by default). */
export function useTheme() {
  const [theme, setThemeState] = useState<ThemeMode>("dark");

  useEffect(() => {
    const stored = window.localStorage.getItem(KEY) as ThemeMode | null;
    const initial: ThemeMode = stored === "light" || stored === "dark" ? stored : "dark";
    setThemeState(initial);
    apply(initial);
  }, []);

  const setTheme = useCallback((mode: ThemeMode) => {
    setThemeState(mode);
    apply(mode);
    window.localStorage.setItem(KEY, mode);
  }, []);

  const toggle = useCallback(
    () => setTheme(theme === "dark" ? "light" : "dark"),
    [theme, setTheme],
  );

  return { theme, setTheme, toggle };
}
