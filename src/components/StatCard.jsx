export default function StatCard({ icon: Icon, label, value, accent }) {
  return (
    <div className="bg-white dark:bg-neutral-900 rounded-2xl shadow-sm border border-neutral-100 dark:border-neutral-800 p-5 flex items-center gap-4">
      <div className={`p-3 rounded-xl ${accent}`}>
        <Icon className="w-6 h-6 text-white" />
      </div>
      <div>
        <p className="text-sm text-neutral-500 dark:text-neutral-400">{label}</p>
        <p className="text-2xl font-bold text-neutral-900 dark:text-white">{value}</p>
      </div>
    </div>
  );
}

// TODO (Ty): wartości `value` dla poszczególnych kart wylicz w App.jsx
// na podstawie danych ze stacji (np. suma dostępnych rowerów,
// liczba stacji offline, średnie obłożenie w %).
