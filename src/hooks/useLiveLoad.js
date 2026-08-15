import { useEffect, useState } from "react";

// Symuluje "żywy" wskaźnik obciążenia floty/stacji.
// Zamiast czystego losowania od zera przy każdym ticku (co dawałoby
// nerwowe skoki 12% -> 89% -> 5%), robimy losowy spacer (random walk)
// z ograniczonym krokiem — wartość "płynie" w górę/w dół, tak jak
// realne obciążenie systemu.
export function useLiveLoad(initial = 50, intervalMs = 3000, step = 12) {
  const [load, setLoad] = useState(initial);

  useEffect(() => {
    const id = setInterval(() => {
      setLoad((prev) => {
        const delta = Math.round((Math.random() - 0.5) * 2 * step);
        const next = prev + delta;
        return Math.min(97, Math.max(4, next));
      });
    }, intervalMs);

    return () => clearInterval(id);
  }, [intervalMs, step]);

  return load;
}
