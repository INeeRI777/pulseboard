import { ArrowUpDown } from "lucide-react";

const statusStyles = {
  online: "bg-lime-100 text-lime-700 dark:bg-lime-900/30 dark:text-lime-400",
  offline: "bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-400",
  maintenance: "bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-400",
};

function batteryColor(pct) {
  if (pct === 0) return "text-neutral-400 dark:text-neutral-600";
  if (pct < 30) return "text-red-500";
  if (pct < 60) return "text-amber-500";
  return "text-lime-500";
}

export default function StationTable({ stations, onSortChange }) {
  return (
    <div className="bg-white dark:bg-neutral-900 rounded-2xl shadow-sm border border-neutral-100 dark:border-neutral-800 overflow-hidden">
      <table className="w-full text-left">
        <thead className="bg-neutral-50 dark:bg-neutral-950 text-sm text-neutral-500 dark:text-neutral-400">
          <tr>
            <th className="px-5 py-3">Stacja</th>
            <th className="px-5 py-3">Miasto</th>
            <th className="px-5 py-3">Dzielnica</th>
            <th
              className="px-5 py-3 cursor-pointer select-none hover:text-lime-500"
              onClick={() => onSortChange("available")}
            >
              <div className="flex items-center gap-1">
                Dostępne rowery <ArrowUpDown className="w-3.5 h-3.5" />
              </div>
            </th>
            <th className="px-5 py-3">Pojemność</th>
            <th
              className="px-5 py-3 cursor-pointer select-none hover:text-lime-500"
              onClick={() => onSortChange("avgBattery")}
            >
              <div className="flex items-center gap-1">
                Bateria <ArrowUpDown className="w-3.5 h-3.5" />
              </div>
            </th>
            <th className="px-5 py-3">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-neutral-100 dark:divide-neutral-800">
          {stations.map((station) => (
            <tr key={station.id} className="text-neutral-800 dark:text-neutral-200">
              <td className="px-5 py-3 font-medium">{station.name}</td>
              <td className="px-5 py-3">{station.city}</td>
              <td className="px-5 py-3">{station.district}</td>
              <td className="px-5 py-3">{station.available}</td>
              <td className="px-5 py-3">{station.capacity}</td>
              <td className={`px-5 py-3 font-semibold ${batteryColor(station.avgBattery)}`}>
                {station.avgBattery > 0 ? `${station.avgBattery}%` : "—"}
              </td>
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
              <td colSpan={7} className="px-5 py-8 text-center text-neutral-400">
                Brak stacji spełniających kryteria filtrowania.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
