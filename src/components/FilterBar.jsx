import { Search, BatteryCharging, X } from "lucide-react";
import { cities } from "../data/mockStations";

// Komponent w pełni kontrolowany z App.jsx.
// Wyszukiwarka filtruje po nazwie stacji, dzielnicy i mieście naraz,
// więc działa zarówno na "Gdańsk Główny", jak i samo "Redłowo" czy "Sopot".

export default function FilterBar({
  searchTerm,
  onSearchChange,
  selectedCity,
  onCityChange,
  highBatteryOnly,
  onToggleHighBattery,
}) {
  const chipBase =
    "px-3 py-1.5 rounded-full text-sm font-medium border transition-colors whitespace-nowrap";
  const chipActive = "bg-lime-500 border-lime-500 text-neutral-950";
  const chipInactive =
    "bg-white dark:bg-neutral-900 border-neutral-200 dark:border-neutral-800 text-neutral-600 dark:text-neutral-300 hover:border-lime-500";

  return (
    <div className="mb-6 space-y-3">
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
          <input
            type="text"
            placeholder="Szukaj stacji, dzielnicy lub ulicy w Trójmieście (np. Sopot Kamienny Potok)"
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full pl-9 pr-9 py-2 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-lime-500"
          />
          {searchTerm && (
            <button
              onClick={() => onSearchChange("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-200"
              aria-label="Wyczyść wyszukiwanie"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Szybkie filtry */}
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => onCityChange("all")}
          className={`${chipBase} ${selectedCity === "all" ? chipActive : chipInactive}`}
        >
          Całe Trójmiasto
        </button>

        {cities.map((city) => (
          <button
            key={city}
            onClick={() => onCityChange(city)}
            className={`${chipBase} ${selectedCity === city ? chipActive : chipInactive}`}
          >
            Tylko {city}
          </button>
        ))}

        <button
          onClick={onToggleHighBattery}
          className={`${chipBase} inline-flex items-center gap-1.5 ${
            highBatteryOnly ? chipActive : chipInactive
          }`}
        >
          <BatteryCharging className="w-3.5 h-3.5" />
          Bateria &gt; 50%
        </button>
      </div>
    </div>
  );
}
