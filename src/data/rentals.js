// Struktura danych modułu wypożyczeń (mock).
// Wszystkie kwoty w PLN, czas trwania w minutach.

export const TARIFFS = {
  standard: {
    id: "standard",
    name: "Standard",
    description: "3,00 zł odblokowanie + 0,50 zł/min",
    unlockFee: 3,
    perMinute: 0.5,
    freeMinutes: 0,
  },
  subscription: {
    id: "subscription",
    name: "Subskrypcja",
    description: "Pierwsze 30 min darmowe, potem 0,50 zł/min",
    unlockFee: 0,
    perMinute: 0.5,
    freeMinutes: 30,
  },
  daily: {
    id: "daily",
    name: "24h",
    description: "Stała opłata 49,00 zł za dobę",
    unlockFee: 0,
    perMinute: 0,
    freeMinutes: 1440,
    flatFee: 49,
  },
};

export const TARIFF_LIST = Object.values(TARIFFS);

/** Wyliczenie kosztu przejazdu wg wybranej taryfy. */
export function calculateCost(tariffId, minutes) {
  const t = TARIFFS[tariffId];
  if (t.flatFee != null) return t.flatFee;
  const billable = Math.max(0, minutes - t.freeMinutes);
  return Math.round((t.unlockFee + billable * t.perMinute) * 100) / 100;
}

const minutesAgo = (m) => new Date(Date.now() - m * 60_000).toISOString();

const raw = [
  { bikeId: "BIKE-104", user: "Anna K.", city: "Gdańsk", startStation: "Gdańsk Główny", endStation: null, startedAt: minutesAgo(18), durationMin: 18, tariff: "standard", status: "active" },
  { bikeId: "BIKE-212", user: "Marek W.", city: "Gdańsk", startStation: "Wrzeszcz PKP", endStation: null, startedAt: minutesAgo(42), durationMin: 42, tariff: "subscription", status: "active" },
  { bikeId: "BIKE-077", user: "Julia S.", city: "Sopot", startStation: "Molo Sopot", endStation: null, startedAt: minutesAgo(7), durationMin: 7, tariff: "standard", status: "active" },
  { bikeId: "BIKE-318", user: "Tomasz R.", city: "Gdynia", startStation: "Gdynia Dworzec", endStation: null, startedAt: minutesAgo(126), durationMin: 126, tariff: "daily", status: "active" },
  { bikeId: "BIKE-145", user: "Ewa P.", city: "Gdańsk", startStation: "Galeria Bałtycka", endStation: null, startedAt: minutesAgo(33), durationMin: 33, tariff: "subscription", status: "active" },
  { bikeId: "BIKE-260", user: "Kamil Z.", city: "Sopot", startStation: "Sopot Centrum", endStation: null, startedAt: minutesAgo(11), durationMin: 11, tariff: "standard", status: "active" },
  { bikeId: "BIKE-091", user: "Natalia B.", city: "Gdynia", startStation: "Skwer Kościuszki", endStation: null, startedAt: minutesAgo(64), durationMin: 64, tariff: "standard", status: "active" },
  { bikeId: "BIKE-402", user: "Piotr M.", city: "Gdańsk", startStation: "Zaspa Rondo", endStation: null, startedAt: minutesAgo(3), durationMin: 3, tariff: "subscription", status: "active" },

  { bikeId: "BIKE-118", user: "Ola D.", city: "Gdańsk", startStation: "Targ Węglowy", endStation: "Park Oliwski", startedAt: minutesAgo(95), durationMin: 24, tariff: "standard", status: "completed" },
  { bikeId: "BIKE-233", user: "Jakub L.", city: "Gdynia", startStation: "Gdynia Redłowo", endStation: "Gdynia Orłowo", startedAt: minutesAgo(150), durationMin: 16, tariff: "subscription", status: "completed" },
  { bikeId: "BIKE-057", user: "Zofia H.", city: "Sopot", startStation: "Dolny Sopot", endStation: "Molo Sopot", startedAt: minutesAgo(210), durationMin: 12, tariff: "standard", status: "completed" },
  { bikeId: "BIKE-301", user: "Adam N.", city: "Gdańsk", startStation: "Przymorze Wielkie", endStation: "Hala Olivia", startedAt: minutesAgo(260), durationMin: 38, tariff: "standard", status: "completed" },
  { bikeId: "BIKE-166", user: "Iga F.", city: "Gdynia", startStation: "Witomino Rondo", endStation: "Gdynia Dworzec", startedAt: minutesAgo(330), durationMin: 29, tariff: "subscription", status: "completed" },
  { bikeId: "BIKE-189", user: "Bartek O.", city: "Gdańsk", startStation: "Katedra Oliwska", endStation: "Wrzeszcz PKP", startedAt: minutesAgo(400), durationMin: 21, tariff: "daily", status: "completed" },
  { bikeId: "BIKE-274", user: "Karolina T.", city: "Sopot", startStation: "Sopot Kamienny Potok", endStation: "Sopot Centrum", startedAt: minutesAgo(470), durationMin: 19, tariff: "standard", status: "completed" },
  { bikeId: "BIKE-355", user: "Michał C.", city: "Gdańsk", startStation: "Park Uphagena", endStation: "Gdańsk Główny", startedAt: minutesAgo(540), durationMin: 44, tariff: "subscription", status: "completed" },
  { bikeId: "BIKE-412", user: "Weronika A.", city: "Gdynia", startStation: "Gdynia Orłowo", endStation: "Skwer Kościuszki", startedAt: minutesAgo(620), durationMin: 27, tariff: "standard", status: "completed" },
  { bikeId: "BIKE-129", user: "Szymon G.", city: "Gdańsk", startStation: "Hala Olivia", endStation: "Zaspa Rondo", startedAt: minutesAgo(1500), durationMin: 15, tariff: "standard", status: "completed" },
  { bikeId: "BIKE-208", user: "Maja E.", city: "Sopot", startStation: "Molo Sopot", endStation: "Dolny Sopot", startedAt: minutesAgo(1720), durationMin: 33, tariff: "subscription", status: "completed" },
  { bikeId: "BIKE-341", user: "Filip J.", city: "Gdynia", startStation: "Gdynia Dworzec", endStation: "Gdynia Redłowo", startedAt: minutesAgo(2600), durationMin: 51, tariff: "daily", status: "completed" },
  { bikeId: "BIKE-263", user: "Alicja W.", city: "Gdańsk", startStation: "Targ Węglowy", endStation: "Galeria Bałtycka", startedAt: minutesAgo(4300), durationMin: 26, tariff: "standard", status: "completed" },
  { bikeId: "BIKE-097", user: "Rafał B.", city: "Gdańsk", startStation: "Park Oliwski", endStation: "Katedra Oliwska", startedAt: minutesAgo(7200), durationMin: 13, tariff: "subscription", status: "completed" },

  { bikeId: "BIKE-999", user: "Damian S.", city: "Gdańsk", startStation: "Wrzeszcz PKP", endStation: null, startedAt: minutesAgo(180), durationMin: 2, tariff: "standard", status: "cancelled" },
  { bikeId: "BIKE-511", user: "Laura K.", city: "Gdynia", startStation: "Witomino Rondo", endStation: null, startedAt: minutesAgo(900), durationMin: 1, tariff: "standard", status: "cancelled" },
  { bikeId: "BIKE-620", user: "Oskar P.", city: "Sopot", startStation: "Sopot Centrum", endStation: null, startedAt: minutesAgo(3100), durationMin: 3, tariff: "subscription", status: "cancelled" },
];

export const mockRentals = raw.map((r, i) => ({
  ...r,
  id: `RIDE-${String(9200 + i * 7)}`,
}));

/** Koszt przejazdu (anulowane = 0 zł). */
export function rentalCost(rental, liveMinutes = rental.durationMin) {
  if (rental.status === "cancelled") return 0;
  return calculateCost(rental.tariff, liveMinutes);
}

/** Cała flota — potrzebna do wskaźnika wykorzystania. */
export const FLEET_SIZE = 42;

export const DATE_RANGES = [
  { id: "today", label: "Dzisiaj", minutes: 60 * 24 },
  { id: "week", label: "Ten tydzień", minutes: 60 * 24 * 7 },
  { id: "month", label: "Ten miesiąc", minutes: 60 * 24 * 30 },
];

export function isInRange(rental, range) {
  const limit = DATE_RANGES.find((r) => r.id === range).minutes;
  const ageMin = (Date.now() - new Date(rental.startedAt).getTime()) / 60_000;
  return ageMin <= limit;
}

export const STATUS_LABELS = {
  active: "W trakcie",
  completed: "Zakończone",
  cancelled: "Anulowane",
};

/** Profil ruchu godzinowego (wykres przychodu / wypożyczeń). */
export const hourlyUsage = [
  { hour: "06:00", rentals: 20, revenue: 210 },
  { hour: "08:00", rentals: 91, revenue: 940 },
  { hour: "10:00", rentals: 59, revenue: 610 },
  { hour: "12:00", rentals: 82, revenue: 870 },
  { hour: "14:00", rentals: 92, revenue: 980 },
  { hour: "16:00", rentals: 136, revenue: 1420 },
  { hour: "18:00", rentals: 161, revenue: 1680 },
  { hour: "20:00", rentals: 79, revenue: 820 },
];
