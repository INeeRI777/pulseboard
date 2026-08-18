import { useEffect, useMemo, useState } from "react";
import { Bike, Coins, Gauge, Timer } from "lucide-react";

import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { KpiCard } from "@/components/dashboard/KpiCard";
import { RentalFilters } from "@/components/dashboard/RentalFilters";
import { RentalsTable } from "@/components/dashboard/RentalsTable";
import { RevenueChart } from "@/components/dashboard/RevenueChart";
import { TariffBreakdown } from "@/components/dashboard/TariffBreakdown";
import {
  DATE_RANGES,
  FLEET_SIZE,
  isInRange,
  mockRentals,
  rentalCost,
} from "@/data/rentals";
import { minutes, pln } from "@/lib/format";
import { useTheme } from "./hooks/useTheme";

/** Licznik na żywo dla aktywnych przejazdów. */
function useNow(intervalMs = 15000) {
  const [now, setNow] = useState(null);
  useEffect(() => {
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), intervalMs);
    return () => clearInterval(id);
  }, [intervalMs]);
  return now;
}

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const now = useNow();

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [tariff, setTariff] = useState("all");
  const [range, setRange] = useState("today");

  const liveMinutes = (rental) => {
    if (rental.status !== "active" || now == null) return rental.durationMin;
    return Math.max(1, Math.round((now - new Date(rental.startedAt).getTime()) / 60_000));
  };

  const inRange = useMemo(() => mockRentals.filter((r) => isInRange(r, range)), [range]);

  const stats = useMemo(() => {
    const active = inRange.filter((r) => r.status === "active");
    const billable = inRange.filter((r) => r.status !== "cancelled");
    const completed = inRange.filter((r) => r.status === "completed");

    const revenueByTariff = { standard: 0, subscription: 0, daily: 0 };
    const ridesByTariff = { standard: 0, subscription: 0, daily: 0 };
    for (const r of billable) {
      revenueByTariff[r.tariff] += rentalCost(r, r.durationMin);
      ridesByTariff[r.tariff] += 1;
    }
    const revenue = Object.values(revenueByTariff).reduce((a, b) => a + b, 0);
    const avgDuration =
      completed.length > 0
        ? completed.reduce((sum, r) => sum + r.durationMin, 0) / completed.length
        : 0;

    return {
      activeCount: active.length,
      revenue,
      revenueByTariff,
      ridesByTariff,
      avgDuration,
      utilisation: (active.length / FLEET_SIZE) * 100,
      totalRides: billable.length,
    };
  }, [inRange]);

  const visible = useMemo(() => {
    const term = search.trim().toLowerCase();
    return inRange
      .filter((r) => (status === "all" ? true : r.status === status))
      .filter((r) => (tariff === "all" ? true : r.tariff === tariff))
      .filter((r) =>
        term === ""
          ? true
          : `${r.id} ${r.bikeId} ${r.user} ${r.startStation} ${r.endStation ?? ""} ${r.city}`
              .toLowerCase()
              .includes(term),
      )
      .sort((a, b) => {
        if (a.status === "active" && b.status !== "active") return -1;
        if (b.status === "active" && a.status !== "active") return 1;
        return new Date(b.startedAt).getTime() - new Date(a.startedAt).getTime();
      });
  }, [inRange, search, status, tariff]);

  const rangeLabel = DATE_RANGES.find((r) => r.id === range).label.toLowerCase();

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader activeCount={stats.activeCount} theme={theme} toggleTheme={toggleTheme} />

      <main className="mx-auto max-w-7xl px-6 py-8">
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <KpiCard
            icon={Bike}
            label="Aktywne wypożyczenia"
            value={String(stats.activeCount)}
            hint="rowery w terenie · aktualizacja na żywo"
            tone="success"
          />
          <KpiCard
            icon={Coins}
            label="Przychód"
            value={pln(stats.revenue)}
            hint={`${stats.totalRides} przejazdów · ${rangeLabel}`}
            tone="brand"
          />
          <KpiCard
            icon={Timer}
            label="Średni czas przejazdu"
            value={stats.avgDuration > 0 ? minutes(stats.avgDuration) : "—"}
            hint="na podstawie zakończonych przejazdów"
            tone="info"
          />
          <KpiCard
            icon={Gauge}
            label="Flota w użyciu"
            value={`${Math.round(stats.utilisation)}%`}
            hint={`${stats.activeCount} z ${FLEET_SIZE} rowerów`}
            tone="warning"
            progress={stats.utilisation}
          />
        </section>

        <section className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <RevenueChart />
          </div>
          <div className="lg:col-span-2">
            <TariffBreakdown
              revenueByTariff={stats.revenueByTariff}
              ridesByTariff={stats.ridesByTariff}
              total={stats.revenue}
            />
          </div>
        </section>

        <section className="mt-8">
          <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
            <div>
              <h2 className="text-base font-semibold">Wypożyczenia</h2>
              <p className="text-xs text-muted-foreground">
                {visible.length} z {inRange.length} rekordów · okres: {rangeLabel}
              </p>
            </div>
          </div>

          <RentalFilters
            search={search}
            onSearch={setSearch}
            status={status}
            onStatus={setStatus}
            tariff={tariff}
            onTariff={setTariff}
            range={range}
            onRange={setRange}
          />

          <div className="mt-4">
            <RentalsTable rentals={visible} liveMinutes={liveMinutes} />
          </div>
        </section>
      </main>
    </div>
  );
}
