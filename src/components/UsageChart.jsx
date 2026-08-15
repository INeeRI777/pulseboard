import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { usageHistoryByCity, usageHistoryAll } from "../data/mockStations";

// Wykres reaguje na wybrane miasto (prop `city` z App.jsx — to samo,
// co steruje filtrami stacji). Dla "all" pokazujemy sumę z całego
// Trójmiasta, dla konkretnego miasta — jego własny profil ruchu.
export default function UsageChart({ city }) {
  const data = city && city !== "all" ? usageHistoryByCity[city] : usageHistoryAll;
  const title = city && city !== "all" ? `Wypożyczenia w ciągu dnia — ${city}` : "Wypożyczenia w ciągu dnia — całe Trójmiasto";

  return (
    <div className="bg-white dark:bg-neutral-900 rounded-2xl shadow-sm border border-neutral-100 dark:border-neutral-800 p-5">
      <h2 className="text-sm font-semibold text-neutral-700 dark:text-neutral-300 mb-4">
        {title}
      </h2>
      <ResponsiveContainer width="100%" height={260}>
        <AreaChart data={data}>
          <defs>
            <linearGradient id="colorRentals" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#84cc16" stopOpacity={0.45} />
              <stop offset="95%" stopColor="#84cc16" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" className="opacity-20" />
          <XAxis dataKey="hour" tick={{ fontSize: 12 }} />
          <YAxis tick={{ fontSize: 12 }} />
          <Tooltip />
          <Area
            type="monotone"
            dataKey="rentals"
            stroke="#65a30d"
            fill="url(#colorRentals)"
            strokeWidth={2}
            isAnimationActive={true}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
