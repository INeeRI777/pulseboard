import { Bike, Moon, Sun } from "lucide-react";

export function DashboardHeader({ activeCount, theme, toggleTheme }) {
  return (
    <header className="border-b border-border bg-card/70 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="rounded-xl p-2 gradient-brand">
            <Bike className="h-5 w-5 text-brand-foreground" />
          </div>
          <div>
            <h1 className="text-lg font-bold leading-none">PulseBoard</h1>
            <p className="mt-1 text-xs text-muted-foreground">
              Analityka wypożyczeń · Trójmiasto
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 rounded-full border border-border bg-background px-3 py-1.5">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-success" />
            </span>
            <span className="text-xs font-medium text-muted-foreground">Na żywo</span>
            <span className="text-xs font-bold tabular-nums">{activeCount} przejazdów</span>
          </div>

          <button
            onClick={toggleTheme}
            className="rounded-full border border-border p-2 hover:bg-muted transition-colors"
            aria-label="Przełącz motyw"
          >
            {theme === "light" ? (
              <Moon className="h-4 w-4 text-muted-foreground" />
            ) : (
              <Sun className="h-4 w-4 text-brand" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
