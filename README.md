# PulseBoard

Panel do monitorowania floty rowerów miejskich — projekt zaliczeniowy.

## Stack

- React + Vite
- Tailwind CSS
- Recharts (wykres wypożyczeń)
- lucide-react (ikonki)

## Uruchomienie

```bash
npm install
npm run dev
```

## Co działa

- layout, header, karty ze statystykami (StatCard)
- dark/light mode — hook `useTheme`, zapamiętuje wybór w localStorage
- wykres wypożyczeń (Recharts) na danych testowych
- tabela stacji z danymi mockowymi
- UI filtrów (input + select) — na razie tylko wygląd, bez realnego filtrowania

## Struktura

```
src/
  components/   FilterBar, Header, StatCard, StationTable, UsageChart
  data/         mockStations.js
  hooks/        useTheme.js
```