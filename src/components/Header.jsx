import { Bike, Moon, Sun } from "lucide-react";
import LiveLoadBadge from "./LiveLoadBadge";

export default function Header({ theme, toggleTheme }) {
  return (
    <header className="flex items-center justify-between py-4 px-6 border-b border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950">
      <div className="flex items-center gap-2">
        <div className="p-1.5 rounded-lg bg-lime-500">
          <Bike className="w-5 h-5 text-neutral-950" />
        </div>
        <h1 className="text-xl font-bold text-neutral-900 dark:text-white">
          PulseBoard
        </h1>
      </div>

      <div className="flex items-center gap-3">
        <LiveLoadBadge />

        <button
          onClick={toggleTheme}
          className="p-2 rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
          aria-label="Przełącz motyw"
        >
          {theme === "light" ? (
            <Moon className="w-5 h-5 text-neutral-700" />
          ) : (
            <Sun className="w-5 h-5 text-lime-400" />
          )}
        </button>
      </div>
    </header>
  );
}
