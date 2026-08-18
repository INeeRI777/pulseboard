import { TARIFF_LIST } from "@/data/rentals";
import { pln } from "@/lib/format";
import { Badge } from "@/components/ui/badge";

export function TariffBreakdown({ revenueByTariff, ridesByTariff, total }) {
  return (
    <div className="card-surface p-5">
      <div className="mb-1 flex items-baseline justify-between">
        <h2 className="text-sm font-semibold">Przychód wg taryfy</h2>
        <span className="text-xs text-muted-foreground">razem {pln(total)}</span>
      </div>
      <p className="mb-5 text-xs text-muted-foreground">
        Podział obrotów na tryby wypożyczenia w wybranym okresie.
      </p>

      <div className="space-y-4">
        {TARIFF_LIST.map((tariff) => {
          const revenue = revenueByTariff[tariff.id] ?? 0;
          const share = total > 0 ? (revenue / total) * 100 : 0;
          return (
            <div key={tariff.id}>
              <div className="flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium">{tariff.name}</span>
                    <Badge variant="secondary" className="text-[10px]">
                      {ridesByTariff[tariff.id] ?? 0} przejazdów
                    </Badge>
                  </div>
                  <p className="truncate text-xs text-muted-foreground">{tariff.description}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold tabular-nums">{pln(revenue)}</p>
                  <p className="text-xs text-muted-foreground tabular-nums">{share.toFixed(0)}%</p>
                </div>
              </div>
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full rounded-full gradient-brand transition-all duration-700"
                  style={{ width: `${share}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
