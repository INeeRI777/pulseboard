// Przykładowe dane wejściowe — stacje floty rowerów w Trójmieście.
// Zakres: Gdańsk, Gdynia, Sopot.

export const cities = ["Gdańsk", "Gdynia", "Sopot"];

// districts zostawione dla kompatybilności (np. gdyby ktoś chciał
// dorobić select po dzielnicy) — filtrowanie w UI działa docelowo
// po mieście + wolnym tekście (nazwa stacji / dzielnica / ulica).
export const districts = [
  "Śródmieście",
  "Wrzeszcz",
  "Oliwa",
  "Przymorze",
  "Zaspa",
  "Śródmieście Gdynia",
  "Redłowo",
  "Orłowo",
  "Witomino",
  "Sopot Centrum",
  "Kamienny Potok",
  "Dolny Sopot",
];

export const mockStations = [
  // --- Gdańsk ---
  { id: 1,  name: "Gdańsk Główny",         city: "Gdańsk", district: "Śródmieście",       capacity: 20, available: 14, status: "online",      avgBattery: 78 },
  { id: 2,  name: "Targ Węglowy",          city: "Gdańsk", district: "Śródmieście",       capacity: 15, available: 2,  status: "online",      avgBattery: 41 },
  { id: 3,  name: "Wrzeszcz PKP",          city: "Gdańsk", district: "Wrzeszcz",          capacity: 25, available: 0,  status: "offline",     avgBattery: 0  },
  { id: 4,  name: "Park Uphagena",         city: "Gdańsk", district: "Wrzeszcz",          capacity: 12, available: 9,  status: "online",      avgBattery: 63 },
  { id: 5,  name: "Katedra Oliwska",       city: "Gdańsk", district: "Oliwa",             capacity: 10, available: 6,  status: "online",      avgBattery: 85 },
  { id: 6,  name: "Park Oliwski",          city: "Gdańsk", district: "Oliwa",             capacity: 18, available: 3,  status: "online",      avgBattery: 29 },
  { id: 7,  name: "Przymorze Wielkie",     city: "Gdańsk", district: "Przymorze",         capacity: 14, available: 14, status: "online",      avgBattery: 91 },
  { id: 8,  name: "Galeria Bałtycka",      city: "Gdańsk", district: "Przymorze",         capacity: 22, available: 1,  status: "maintenance", avgBattery: 12 },
  { id: 9,  name: "Zaspa Rondo",           city: "Gdańsk", district: "Zaspa",             capacity: 16, available: 8,  status: "online",      avgBattery: 55 },
  { id: 10, name: "Hala Olivia",           city: "Gdańsk", district: "Zaspa",             capacity: 20, available: 0,  status: "offline",     avgBattery: 0  },

  // --- Gdynia ---
  { id: 11, name: "Gdynia Dworzec",        city: "Gdynia", district: "Śródmieście Gdynia", capacity: 18, available: 11, status: "online",      avgBattery: 72 },
  { id: 12, name: "Skwer Kościuszki",      city: "Gdynia", district: "Śródmieście Gdynia", capacity: 20, available: 4,  status: "online",      avgBattery: 38 },
  { id: 13, name: "Gdynia Redłowo",        city: "Gdynia", district: "Redłowo",            capacity: 12, available: 9,  status: "online",      avgBattery: 88 },
  { id: 14, name: "Gdynia Orłowo",         city: "Gdynia", district: "Orłowo",             capacity: 14, available: 5,  status: "online",      avgBattery: 51 },
  { id: 15, name: "Witomino Rondo",        city: "Gdynia", district: "Witomino",           capacity: 10, available: 0,  status: "offline",     avgBattery: 0  },

  // --- Sopot ---
  { id: 16, name: "Sopot Centrum",         city: "Sopot",  district: "Sopot Centrum",     capacity: 20, available: 16, status: "online",      avgBattery: 82 },
  { id: 17, name: "Molo Sopot",            city: "Sopot",  district: "Sopot Centrum",     capacity: 16, available: 3,  status: "online",      avgBattery: 24 },
  { id: 18, name: "Sopot Kamienny Potok",  city: "Sopot",  district: "Kamienny Potok",     capacity: 12, available: 7,  status: "online",      avgBattery: 66 },
  { id: 19, name: "Dolny Sopot",           city: "Sopot",  district: "Dolny Sopot",        capacity: 10, available: 1,  status: "maintenance", avgBattery: 18 },
];

// Przykładowe dane historyczne do wykresu (godzina -> liczba wypożyczeń).
// Każde miasto ma inny profil ruchu:
// - Gdańsk:  klasyczne dojazdy do pracy/szkoły, ostre piki 8:00 i 16-18:00
// - Gdynia:  podobny wzorzec dojazdowy, ale bardziej rozjechany w ciągu dnia
//            (dużo ruchu w porcie/biurowcach), łagodniejszy szczyt poranny
// - Sopot:   miasto turystyczno-rozrywkowe — rano prawie nic, ruch rośnie
//            w środku dnia i trzyma się do wieczora (spacery, molo, plaża)
export const usageHistoryByCity = {
  "Gdańsk": [
    { hour: "06:00", rentals: 10 },
    { hour: "08:00", rentals: 52 },
    { hour: "10:00", rentals: 24 },
    { hour: "12:00", rentals: 29 },
    { hour: "14:00", rentals: 27 },
    { hour: "16:00", rentals: 58 },
    { hour: "18:00", rentals: 71 },
    { hour: "20:00", rentals: 22 },
  ],
  "Gdynia": [
    { hour: "06:00", rentals: 8 },
    { hour: "08:00", rentals: 33 },
    { hour: "10:00", rentals: 21 },
    { hour: "12:00", rentals: 26 },
    { hour: "14:00", rentals: 30 },
    { hour: "16:00", rentals: 37 },
    { hour: "18:00", rentals: 44 },
    { hour: "20:00", rentals: 19 },
  ],
  "Sopot": [
    { hour: "06:00", rentals: 2 },
    { hour: "08:00", rentals: 6 },
    { hour: "10:00", rentals: 14 },
    { hour: "12:00", rentals: 27 },
    { hour: "14:00", rentals: 35 },
    { hour: "16:00", rentals: 41 },
    { hour: "18:00", rentals: 46 },
    { hour: "20:00", rentals: 38 },
  ],
};

// Widok "Całe Trójmiasto" — suma wypożyczeń ze wszystkich trzech miast
// dla tej samej godziny.
export const usageHistoryAll = usageHistoryByCity["Gdańsk"].map((entry, i) => ({
  hour: entry.hour,
  rentals:
    usageHistoryByCity["Gdańsk"][i].rentals +
    usageHistoryByCity["Gdynia"][i].rentals +
    usageHistoryByCity["Sopot"][i].rentals,
}));

// Zachowane dla kompatybilności wstecznej (stary import gdzieś w kodzie).
export const usageHistory = usageHistoryAll;
