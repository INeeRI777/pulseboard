import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { usageHistory } from "../data/mockStations";

// Ten wykres na razie renderuje STATYCZNE dane z usageHistory.
//
// TODO (Ty), pomysły na rozbudowę:
// 1. Dodaj useState + useEffect z setInterval, który co X sekund dokłada
//    nowy punkt danych na końcu tablicy (i usuwa najstarszy), żeby wykres
//    "żył" w czasie rzeczywistym.
// 2. Dodaj drugą serię danych (np. liczba zwrotów obok wypożyczeń) i
//    pokaż ją jako drugą <Area> w innym kolorze.
export default function UsageChart() {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 p-5">
      <h2 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-4">
        Wypożyczenia w ciągu dnia
      </h2>
      <ResponsiveContainer width="100%" height={260}>
        <AreaChart data={usageHistory}>
          <defs>
            <linearGradient id="colorRentals" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.4} />
              <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" className="opacity-20" />
          <XAxis dataKey="hour" tick={{ fontSize: 12 }} />
          <YAxis tick={{ fontSize: 12 }} />
          <Tooltip />
          <Area
            type="monotone"
            dataKey="rentals"
            stroke="#3b82f6"
            fill="url(#colorRentals)"
            strokeWidth={2}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
