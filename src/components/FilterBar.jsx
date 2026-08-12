import { Search } from "lucide-react";
import { districts } from "../data/mockStations";

// Ten komponent jest "kontrolowany" z App.jsx: dostaje aktualne wartości
// filtrów i funkcje do ich zmiany jako propsy.
//
// TODO (Ty) w App.jsx:
// 1. Stwórz stan: const [searchTerm, setSearchTerm] = useState("")
// 2. Stwórz stan: const [selectedDistrict, setSelectedDistrict] = useState("all")
// 3. Przekaż je tutaj jako propsy i podłącz onChange do setterów
// 4. W App.jsx użyj .filter() na tablicy stacji na podstawie tych stanów

export default function FilterBar({
  searchTerm,
  onSearchChange,
  selectedDistrict,
  onDistrictChange,
}) {
  return (
    <div className="flex flex-col sm:flex-row gap-3 mb-6">
      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <input
          type="text"
          placeholder="Szukaj stacji..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full pl-9 pr-4 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <select
        value={selectedDistrict}
        onChange={(e) => onDistrictChange(e.target.value)}
        className="px-4 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option value="all">Wszystkie dzielnice</option>
        {districts.map((d) => (
          <option key={d} value={d}>
            {d}
          </option>
        ))}
      </select>
    </div>
  );
}
