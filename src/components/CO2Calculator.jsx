import { useState } from "react";
import { Leaf, Coins } from "lucide-react";

// Założenia (uproszczone, ale realistyczne dla przeciętnego auta w PL):
// - emisja CO2: ~120 g/km dla przeciętnego samochodu spalinowego
// - koszt przejazdu autem: ~0.83 PLN/km (paliwo + eksploatacja, bez amortyzacji)
// Porównanie 1:1 z rowerem — zakładamy, że koszt/emisja samego przejazdu
// rowerem miejskim są pomijalne względem samochodu.
const CO2_PER_KM_CAR_G = 120;
const COST_PER_KM_CAR_PLN = 0.83;

export default function CO2Calculator() {
  const [km, setKm] = useState(5);

  const co2SavedKg = ((km * CO2_PER_KM_CAR_G) / 1000).toFixed(2);
  const costSavedPln = (km * COST_PER_KM_CAR_PLN).toFixed(2);

  return (
    <div className="bg-white dark:bg-neutral-900 rounded-2xl shadow-sm border border-neutral-100 dark:border-neutral-800 p-5">
      <h2 className="text-sm font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
        Kalkulator oszczędności
      </h2>
      <p className="text-xs text-neutral-400 dark:text-neutral-500 mb-5">
        Ile zyskujesz, wybierając rower zamiast samochodu?
      </p>

      <div className="mb-6">
        <div className="flex items-baseline justify-between mb-2">
          <label htmlFor="distance" className="text-sm text-neutral-600 dark:text-neutral-300">
            Dystans przejazdu
          </label>
          <span className="text-lg font-bold text-lime-600 dark:text-lime-400 tabular-nums">
            {km} km
          </span>
        </div>
        <input
          id="distance"
          type="range"
          min={1}
          max={30}
          step={1}
          value={km}
          onChange={(e) => setKm(Number(e.target.value))}
          className="w-full h-2 rounded-full appearance-none bg-neutral-200 dark:bg-neutral-800 accent-lime-500 cursor-pointer"
        />
        <div className="flex justify-between text-xs text-neutral-400 mt-1">
          <span>1 km</span>
          <span>30 km</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="rounded-xl bg-lime-50 dark:bg-lime-950/30 border border-lime-100 dark:border-lime-900/40 p-4">
          <div className="flex items-center gap-2 mb-1 text-lime-600 dark:text-lime-400">
            <Leaf className="w-4 h-4" />
            <span className="text-xs font-medium">Zaoszczędzone CO2</span>
          </div>
          <p className="text-2xl font-bold text-neutral-900 dark:text-white">
            {co2SavedKg} <span className="text-base font-medium text-neutral-500">kg</span>
          </p>
        </div>

        <div className="rounded-xl bg-neutral-100 dark:bg-neutral-800/60 border border-neutral-200 dark:border-neutral-700 p-4">
          <div className="flex items-center gap-2 mb-1 text-neutral-600 dark:text-neutral-300">
            <Coins className="w-4 h-4" />
            <span className="text-xs font-medium">Zaoszczędzone pieniądze</span>
          </div>
          <p className="text-2xl font-bold text-neutral-900 dark:text-white">
            {costSavedPln} <span className="text-base font-medium text-neutral-500">zł</span>
          </p>
        </div>
      </div>

      <p className="text-[11px] text-neutral-400 dark:text-neutral-600 mt-4">
        Szacunki oparte na przeciętnej emisji ~{CO2_PER_KM_CAR_G} g CO2/km i koszcie ~
        {COST_PER_KM_CAR_PLN.toString().replace(".", ",")} zł/km dla samochodu spalinowego. Realne
        wartości zależą od modelu auta i stylu jazdy.
      </p>
    </div>
  );
}
