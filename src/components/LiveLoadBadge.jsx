import { useLiveLoad } from "../hooks/useLiveLoad";

function loadColor(pct) {
  if (pct < 40) return "bg-lime-500";
  if (pct < 75) return "bg-amber-500";
  return "bg-red-500";
}

export default function LiveLoadBadge() {
  // Start od 42%, tick co 3s, maks. skok +/-12 punktów procentowych.
  const load = useLiveLoad(42, 3000, 12);
  const color = loadColor(load);

  return (
    <div
      className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800"
      title="Obciążenie floty w czasie rzeczywistym"
    >
      <span className="relative flex h-2.5 w-2.5">
        <span
          className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${color}`}
        />
        <span className={`relative inline-flex rounded-full h-2.5 w-2.5 ${color}`} />
      </span>
      <span className="text-xs font-medium text-neutral-600 dark:text-neutral-300">
        Na żywo
      </span>
      <span className="text-xs font-bold text-neutral-900 dark:text-white tabular-nums w-8 text-right">
        {load}%
      </span>
    </div>
  );
}
