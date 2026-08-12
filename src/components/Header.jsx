import { Bike, Moon, Sun } from "lucide-react";

export default function Header({ theme, toggleTheme }) {
  return (
    <header className="flex items-center justify-between py-4 px-6 border-b border-gray-200 dark:border-gray-700">
      <div className="flex items-center gap-2">
        <Bike className="w-7 h-7 text-blue-600 dark:text-blue-400" />
        <h1 className="text-xl font-bold text-gray-900 dark:text-white">
          PulseBoard
        </h1>
      </div>

      <button
        onClick={toggleTheme}
        className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
        aria-label="Przełącz motyw"
      >
        {theme === "light" ? (
          <Moon className="w-5 h-5 text-gray-700" />
        ) : (
          <Sun className="w-5 h-5 text-yellow-400" />
        )}
      </button>
    </header>
  );
}
