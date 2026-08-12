// Przykładowe dane wejściowe — stacje systemu rowerów miejskich.
// To są DANE, nie logika — logikę (filtrowanie/sortowanie/live update)
// dopisujesz sam w komponentach.

export const districts = ["Śródmieście", "Wrzeszcz", "Oliwa", "Przymorze", "Zaspa"];

export const mockStations = [
  { id: 1, name: "Dworzec Główny",       district: "Śródmieście", capacity: 20, available: 14, status: "online" },
  { id: 2, name: "Targ Węglowy",         district: "Śródmieście", capacity: 15, available: 2,  status: "online" },
  { id: 3, name: "Wrzeszcz PKP",         district: "Wrzeszcz",    capacity: 25, available: 0,  status: "offline" },
  { id: 4, name: "Park Uphagena",        district: "Wrzeszcz",    capacity: 12, available: 9,  status: "online" },
  { id: 5, name: "Katedra Oliwska",      district: "Oliwa",       capacity: 10, available: 6,  status: "online" },
  { id: 6, name: "Park Oliwski",         district: "Oliwa",       capacity: 18, available: 3,  status: "online" },
  { id: 7, name: "Przymorze Wielkie",    district: "Przymorze",   capacity: 14, available: 14, status: "online" },
  { id: 8, name: "Galeria Bałtycka",     district: "Przymorze",   capacity: 22, available: 1,  status: "maintenance" },
  { id: 9, name: "Zaspa Rondo",          district: "Zaspa",       capacity: 16, available: 8,  status: "online" },
  { id: 10, name: "Hala Olivia",         district: "Zaspa",       capacity: 20, available: 0,  status: "offline" },
];

// Przykładowe dane historyczne do wykresu (godzina -> liczba wypożyczeń)
// TODO (Ty): docelowo możesz to generować dynamicznie w useEffect,
// żeby symulować "żywe" dane zamiast stałej tablicy.
export const usageHistory = [
  { hour: "06:00", rentals: 12 },
  { hour: "08:00", rentals: 58 },
  { hour: "10:00", rentals: 34 },
  { hour: "12:00", rentals: 41 },
  { hour: "14:00", rentals: 39 },
  { hour: "16:00", rentals: 62 },
  { hour: "18:00", rentals: 77 },
  { hour: "20:00", rentals: 28 },
];
