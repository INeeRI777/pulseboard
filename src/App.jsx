import { useState } from "react";
import { Bike, AlertTriangle, Gauge } from "lucide-react";

import Header from "./components/Header";
import StatCard from "./components/StatCard";
import FilterBar from "./components/FilterBar";
import StationTable from "./components/StationTable";
import UsageChart from "./components/UsageChart";
import { mockStations } from "./data/mockStations";
import { useTheme } from "./hooks/useTheme";

export default function App() {
  const { theme, toggleTheme } = useTheme();

  // --- Stan filtrów i sortowania ---
  // Na razie zadeklarowany, ale NIEwykorzystany do filtrowania danych.
  // TODO (Ty): użyj tych stanów, żeby faktycznie przefiltrować `mockStations`
  // przed przekazaniem do <StationTable />.
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDistrict, setSelectedDistrict] = useState("all");
  const [sortKey, setSortKey] = useState(null);

  // TODO (Ty): zamień na prawdziwe filtrowanie, np.:
  // const visibleStations = mockStations
  //   .filter(s => s.name.toLowerCase().includes(searchTerm.toLowerCase()))
  //   .filter(s => selectedDistrict === "all" || s.district === selectedDistrict);
  const visibleStations = mockStations;

  const handleSortChange = (key) => {
    setSortKey(key);
    // TODO (Ty): dopisz właściwą logikę sortowania (rosnąco/malejąco)
    console.log("Sortuj po:", key);
  };

  // TODO (Ty): wylicz te wartości na podstawie mockStations,
  // zamiast trzymać je na sztywno.
  const totalAvailable = mockStations.reduce((sum, s) => sum + s.available, 0);
  const offlineCount = mockStations.filter((s) => s.status === "offline").length;
  const avgLoadPercent = Math.round(
    (mockStations.reduce((sum, s) => sum + s.available / s.capacity, 0) /
      mockStations.length) *
      100
  );

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
      <Header theme={theme} toggleTheme={toggleTheme} />

      <main className="max-w-6xl mx-auto px-6 py-8">
        {/* Karty statystyk */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <StatCard
            icon={Bike}
            label="Dostępne rowery"
            value={totalAvailable}
            accent="bg-blue-500"
          />
          <StatCard
            icon={AlertTriangle}
            label="Stacje offline"
            value={offlineCount}
            accent="bg-red-500"
          />
          <StatCard
            icon={Gauge}
            label="Średnie obciążenie"
            value={`${avgLoadPercent}%`}
            accent="bg-emerald-500"
          />
        </div>

        {/* Wykres */}
        <div className="mb-8">
          <UsageChart />
        </div>

        {/* Filtry + tabela */}
        <FilterBar
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          selectedDistrict={selectedDistrict}
          onDistrictChange={setSelectedDistrict}
        />
        <StationTable stations={visibleStations} onSortChange={handleSortChange} />
      </main>
    </div>
  );
}
