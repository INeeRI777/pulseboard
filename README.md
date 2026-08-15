# PulseBoard

Panel do monitorowania floty rowerów miejskich w Trójmieście (Gdańsk / Gdynia / Sopot) — projekt zaliczeniowy, w stylu Bolta/Tiera.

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
- branding lime + graphite/czerń zamiast domyślnych kolorów Tailwinda
- wskaźnik "Na żywo" w headerze — symulacja obciążenia floty na bieżąco
- karta "Średnia bateria floty" — realna średnia liczona z danych stacji
- wykres wypożyczeń (Recharts), osobny profil danych dla Gdańska/Gdyni/Sopotu + suma dla całego Trójmiasta
- wyszukiwarka + filtry po mieście i baterii, realnie podpięte (nie tylko UI)
- tabela stacji z sortowaniem po dostępnych rowerach i baterii
- kalkulator oszczędności CO2 / PLN względem przejazdu samochodem

## Struktura

```
src/
  components/   CO2Calculator, FilterBar, Header, LiveLoadBadge,
                 StatCard, StationTable, UsageChart
  data/         mockStations.js
  hooks/        useTheme.js, useLiveLoad.js
```

## Changelog

### Wskaźnik obciążenia na żywo

Dorzuciłem `useLiveLoad` — prosty hook z `setInterval`, który co 3 sekundy
przesuwa wartość procentową o losowy krok (max +/-12 p.p.), więc liczba nie
skacze jak szalona tylko "płynie" w górę i w dół, bardziej jak prawdziwe
obciążenie floty. Siedzi w headerze jako `LiveLoadBadge` — pulsująca kropka
(kolor zależny od poziomu: lime/pomarańczowy/czerwony) + napis "Na żywo" +
aktualny procent. To czysto kosmetyczna symulacja, żadnego prawdziwego API
pod spodem — chodziło o to, żeby dashboard wyglądał żywo, a nie o realne dane.

Karta "Średnia bateria floty" na górze strony to celowo **nie** to samo —
tam liczę prawdziwą średnią z `avgBattery` w mocku, bez losowości. Miałem
wcześniej dwie niezależne symulacje obok siebie pokazujące różne liczby pod
tą samą nazwą "obciążenie" i wyglądało to jak bug, więc rozdzieliłem:
jedna wartość jawnie dekoracyjna (header), druga realna (karta statystyk).

### Wyszukiwarka ograniczona do Trójmiasta

Rozszerzyłem `mockStations.js` — stacje teraz obejmują Gdańsk, Gdynię i Sopot
(wcześniej był tylko Gdańsk), plus dodałem pole `avgBattery` do każdej stacji.

Wyszukiwarka w końcu robi to, co powinna: filtruje po nazwie stacji,
dzielnicy i mieście jednocześnie, więc wpisanie "Gdańsk Główny", samego
"Redłowo" albo "Sopot" działa tak jak trzeba. Dodałem też chipy z szybkimi
filtrami nad tabelą — "Całe Trójmiasto" / "Tylko Gdańsk" / "Tylko Gdynia" /
"Tylko Sopot" oraz "Bateria > 50%". Filtrowanie i sortowanie (kliknięcie w
nagłówek kolumny "Dostępne rowery" albo "Bateria") są realnie podpięte
w `App.jsx` przez `useMemo`, a nie tylko atrapą w UI jak wcześniej.

Karty statystyk na górze (dostępne rowery, offline, bateria floty) liczą się
zawsze od całej floty Trójmiasta, niezależnie od filtrów — tabela poniżej
pokazuje wynik wyszukiwania, ale statystyki mają dawać pełny obraz.

### Nowa kolorystyka (branding)

Zmieniłem całą paletę — było niebiesko-szare Tailwindowe domyślne, teraz jest
lime (`lime-500`/`lime-600`) jako główny akcent na ciemnym, matowym tle
(`neutral-900`/`neutral-950` zamiast zwykłego `gray`). Jasny szary został
tylko jako tło drugorzędnych elementów i tekstu pomocniczego. Status "online"
w tabeli też przeszedł na lime, żeby całość trzymała się jednego motywu.
Czerwień i bursztyn (offline/maintenance) zostały bez zmian — to sygnały
alarmowe, nie chciałem ich rozmywać w zieleni.

### Wykres zależny od wybranego miasta

`UsageChart` dostaje teraz prop `city` (to samo `selectedCity`, które steruje
filtrami) i renderuje inny zestaw danych w zależności od wyboru. Dorobiłem
trzy osobne profile ruchu w `usageHistoryByCity`:

- **Gdańsk** — klasyczny dojazdowy: ostry pik 8:00 i drugi, mocniejszy 16-18:00
- **Gdynia** — podobny wzorzec, ale bardziej rozjechany w ciągu dnia, łagodniejsze piki
- **Sopot** — praktycznie nic rano, ruch narasta w środku dnia i trzyma się
  do wieczora — sensowne dla miasta turystyczno-spacerowego, a nie dojazdowego

Dla widoku "Całe Trójmiasto" wykres pokazuje sumę wszystkich trzech (liczoną
w `usageHistoryAll`). Tytuł wykresu też się zmienia razem z danymi, żeby było
jasne, na co się akurat patrzy.

### Kalkulator oszczędności CO2 / PLN

Nowy komponent `CO2Calculator` pod tabelą stacji — suwak od 1 do 30 km,
użytkownik przesuwa i na żywo widzi ile CO2 (kg) i złotówek oszczędza
wybierając rower zamiast samochodu na danym dystansie. Przyjąłem uproszczone,
ale sensowne założenia: ~120 g CO2/km i ~0,83 zł/km dla przeciętnego auta
spalinowego (paliwo + eksploatacja), rower liczony jako praktycznie zerowy
koszt krańcowy na tle porównania. Założenia są wypisane małym druczkiem pod
wynikiem, bo to oczywiście uproszczenie, nie audyt środowiskowy.