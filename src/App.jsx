import { useMemo, useState } from "react";
import { Bike, AlertTriangle, BatteryCharging } from "lucide-react";

import Header from "./components/Header";
import StatCard from "./components/StatCard";
import FilterBar from "./components/FilterBar";
import StationTable from "./components/StationTable";
import UsageChart from "./components/UsageChart";
import CO2Calculator from "./components/CO2Calculator";
import { mockStations } from "./data/mockStations";
import { useTheme } from "./hooks/useTheme";

export default function App() {
  const { theme, toggleTheme } = useTheme();

  // --- Stan filtrów i sortowania ---
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCity, setSelectedCity] = useState("all"); // "all" | "Gdańsk" | "Gdynia" | "Sopot"
  const [highBatteryOnly, setHighBatteryOnly] = useState(false);
  const [sortKey, setSortKey] = useState(null);
  const [sortDirection, setSortDirection] = useState("asc");

  const handleSortChange = (key) => {
    if (sortKey === key) {
      setSortDirection((prev) => (prev === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortDirection("asc");
    }
  };

  const visibleStations = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();

    let result = mockStations.filter((station) => {
      const matchesSearch =
        term === "" ||
        `${station.name} ${station.district} ${station.city}`
          .toLowerCase()
          .includes(term);

      const matchesCity = selectedCity === "all" || station.city === selectedCity;

      const matchesBattery = !highBatteryOnly || station.avgBattery > 50;

      return matchesSearch && matchesCity && matchesBattery;
    });

    if (sortKey) {
      result = [...result].sort((a, b) => {
        const diff = a[sortKey] - b[sortKey];
        return sortDirection === "asc" ? diff : -diff;
      });
    }

    return result;
  }, [searchTerm, selectedCity, highBatteryOnly, sortKey, sortDirection]);

  // Statystyki liczone zawsze na podstawie CAŁEJ floty (Trójmiasto),
  // niezależnie od aktualnych filtrów wyszukiwarki.
  const totalAvailable = mockStations.reduce((sum, s) => sum + s.available, 0);
  const offlineCount = mockStations.filter((s) => s.status === "offline").length;

  // Prawdziwa średnia z danych (nie symulacja) — liczona tylko ze stacji,
  // które mają jakiekolwiek dostępne rowery (offline mają avgBattery = 0,
  // co bez tego zaniżałoby wynik i wyglądałoby jak awaria danych).
  const stationsWithBikes = mockStations.filter((s) => s.available > 0);
  const avgFleetBattery = Math.round(
    stationsWithBikes.reduce((sum, s) => sum + s.avgBattery, 0) / stationsWithBikes.length
  );

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-950 transition-colors">
      <Header theme={theme} toggleTheme={toggleTheme} />

      <main className="max-w-6xl mx-auto px-6 py-8">
        {/* Karty statystyk */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <StatCard
            icon={Bike}
            label="Dostępne rowery (Trójmiasto)"
            value={totalAvailable}
            accent="bg-lime-500"
          />
          <StatCard
            icon={AlertTriangle}
            label="Stacje offline"
            value={offlineCount}
            accent="bg-red-500"
          />
          <StatCard
            icon={BatteryCharging}
            label="Średnia bateria floty"
            value={`${avgFleetBattery}%`}
            accent="bg-neutral-800 dark:bg-neutral-700"
          />
        </div>

        {/* Wykres — reaguje na wybrane miasto */}
        <div className="mb-8">
          <UsageChart city={selectedCity} />
        </div>

        {/* Filtry + tabela */}
        <FilterBar
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          selectedCity={selectedCity}
          onCityChange={setSelectedCity}
          highBatteryOnly={highBatteryOnly}
          onToggleHighBattery={() => setHighBatteryOnly((prev) => !prev)}
        />
        <StationTable stations={visibleStations} onSortChange={handleSortChange} />

        {/* Kalkulator oszczędności CO2 / PLN */}
        <div className="mt-8">
          <CO2Calculator />
        </div>
      </main>
    </div>
  );
}