import { useEffect, useState } from "react";

// Prosty hook do przełączania Dark/Light mode.
// Zapisuje wybór w localStorage, żeby motyw nie resetował się po odświeżeniu.
export function useTheme() {
  const [theme, setTheme] = useState(
    () => localStorage.getItem("pulseboard-theme") || "light"
  );

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    localStorage.setItem("pulseboard-theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return { theme, toggleTheme };
}
