import { Search, X } from "lucide-react";
import { DATE_RANGES, STATUS_LABELS, TARIFF_LIST } from "@/data/rentals";
import { cn } from "@/lib/utils";

const chip = "rounded-full border px-3 py-1.5 text-sm font-medium transition-colors whitespace-nowrap";
const chipOn = "gradient-brand border-transparent text-brand-foreground";
const chipOff = "bg-card border-border text-muted-foreground hover:border-brand hover:text-foreground";

export function RentalFilters({
  search,
  onSearch,
  status,
  onStatus,
  tariff,
  onTariff,
  range,
  onRange,
}) {
  return (
    <div className="space-y-3">
      <div className="relative">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <input
          type="text"
          value={search}
          onChange={(e) => onSearch(e.target.value)}
          placeholder="Szukaj po ID przejazdu, rowerze, użytkowniku lub stacji…"
          className="h-11 w-full rounded-xl border border-border bg-card pl-9 pr-9 text-sm outline-none focus:ring-2 focus:ring-ring"
          aria-label="Szukaj wypożyczeń"
        />
        {search && (
          <button
            onClick={() => onSearch("")}
            aria-label="Wyczyść wyszukiwanie"
            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Status
        </span>
        <button onClick={() => onStatus("all")} className={cn(chip, status === "all" ? chipOn : chipOff)}>
          Wszystkie
        </button>
        {Object.keys(STATUS_LABELS).map((s) => (
          <button key={s} onClick={() => onStatus(s)} className={cn(chip, status === s ? chipOn : chipOff)}>
            {STATUS_LABELS[s]}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Taryfa
        </span>
        <button onClick={() => onTariff("all")} className={cn(chip, tariff === "all" ? chipOn : chipOff)}>
          Wszystkie
        </button>
        {TARIFF_LIST.map((t) => (
          <button
            key={t.id}
            onClick={() => onTariff(t.id)}
            className={cn(chip, tariff === t.id ? chipOn : chipOff)}
          >
            {t.name}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Okres
        </span>
        {DATE_RANGES.map((r) => (
          <button key={r.id} onClick={() => onRange(r.id)} className={cn(chip, range === r.id ? chipOn : chipOff)}>
            {r.label}
          </button>
        ))}
      </div>
    </div>
  );
}
