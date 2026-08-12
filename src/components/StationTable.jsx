import { ArrowUpDown } from "lucide-react";

const statusStyles = {
  online: "bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-400",
  offline: "bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-400",
  maintenance: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/40 dark:text-yellow-400",
};

// TODO (Ty) w App.jsx:
// 1. Napisz funkcję sortStations(stations, sortKey, sortDirection), która
//    zwraca posortowaną KOPIĘ tablicy (nie mutuj oryginału!).
// 2. Podłącz kliknięcie w nagłówek kolumny do zmiany stanu sortKey/sortDirection.
// 3. (Opcjonalnie, zaawansowane) W App.jsx dodaj useEffect z setInterval,
//    który co kilka sekund losowo zmienia wartość `available` dla jednej
//    stacji, żeby zasymulować "żywe" dane. Pamiętaj o clearInterval
//    w funkcji czyszczącej useEffect!

export default function StationTable({ stations, onSortChange }) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
      <table className="w-full text-left">
        <thead className="bg-gray-50 dark:bg-gray-900/40 text-sm text-gray-500 dark:text-gray-400">
          <tr>
            <th className="px-5 py-3">Stacja</th>
            <th className="px-5 py-3">Dzielnica</th>
            <th
              className="px-5 py-3 cursor-pointer select-none"
              onClick={() => onSortChange("available")}
            >
              <div className="flex items-center gap-1">
                Dostępne rowery <ArrowUpDown className="w-3.5 h-3.5" />
              </div>
            </th>
            <th className="px-5 py-3">Pojemność</th>
            <th className="px-5 py-3">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
          {stations.map((station) => (
            <tr key={station.id} className="text-gray-800 dark:text-gray-200">
              <td className="px-5 py-3 font-medium">{station.name}</td>
              <td className="px-5 py-3">{station.district}</td>
              <td className="px-5 py-3">{station.available}</td>
              <td className="px-5 py-3">{station.capacity}</td>
              <td className="px-5 py-3">
                <span
                  className={`text-xs font-semibold px-2.5 py-1 rounded-full ${statusStyles[station.status]}`}
                >
                  {station.status}
                </span>
              </td>
            </tr>
          ))}

          {stations.length === 0 && (
            <tr>
              <td colSpan={5} className="px-5 py-8 text-center text-gray-400">
                Brak stacji spełniających kryteria filtrowania.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
