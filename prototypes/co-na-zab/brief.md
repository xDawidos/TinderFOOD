# Game Brief: Co na ząb?

## In your words
tinder ale do jedzenia

co na ząb?
Użytkownik podaje miasto
odpowiada na pytania
czy idzie sam, na randkę czy z rodziną
czy może ewentualnie poczekać w kolejce
i wybiera ikonkę z listy jedzenia

aplikacja wyszukuje w tym mieście knajp/restauracji, barów itd. Zależy co tam ma być

i wyskakuje okno do swipeowania jak na tinderze

w wyborze można swipować lewo- odrzucić
prawo - zgodzić się i wtedy aplikacja wrzuca lokalizację na mapę

pokazuje oceny z googla, pod tym oceny użytkowników aplikacji a jeszcze pod tym 3 ostatnie opinie użytkowników coś na ząb

po zjedzeniu aplikacja pyta o ocenę i o dodanie zdjęć posiłków. Zdjęcia posiłków wyskakują jako dodatkowe zdjęcia jak na tinderze

1. Źródło: z OpenStreetMap
2. Kolejka: Przy nie chcę czekać odpadają knajpy gdzie są na ogół kolejki i jest długi czas oczekiwania
3. Towarzystwo: „Randka” promuje klimatyczne restauracje i bary z winem. „Rodzina” promuje lokale z miejscem dla dzieci i odrzuca bary. „Sam” promuje szybkie jedzenie, bary i bistro.
4. Ikonki: może być na start- to mają być ikonki a nie emotikonki.
5. Po zjedzeniu: Polubiony lokal trafia na mapę i na listę „Moje matche” z przyciskiem „Zjadłem!”. Po kliknięciu pojawia się ocena w gwiazdkach, opinia i dodawanie zdjęć posiłku. Zdjęcia zapisują się w przeglądarce i pokazują się potem na karcie jako kolejne fotki, które przewijasz tapnięciem jak na Tinderze.
6. Wygląd: Ciemna zieleń w tle z takimi jedzeniowymi doodlami. Jakieś widelce, makarony pizze w kolorze jasnoszarym. Na środku ma być Prostokąt z propozycją knajpy a na dole Czerwony krzyżyk po lewej i zielony widelec po prawej.
7. Mapa: tak - ewentulanie przekierowanie na google mapsa z lokalizacją knajpy.
8. Zakres: pełna ścieżka. Do tego użytkownik na początku wybiera swoje miasto i ma zakładkę profil. Rownież w tej zakładce widać poziomy "znajomości" albo inaczej nazwane np. lokalny krytyk, znawca smaków, smakosz itd. Logowanie itd. zostawmy na później

After play: wyświetla się mapa z kanjpami ale knajpy są fikcyjne. Wszystko działa, podoba mi się element muzyczny i grafika. Rób dalej
After play: problem jest taki, że serwery openmap chyba w ogóle nie odpowidają. Długofalowo planujemy przenieść się na googlemaps API
After play: dodaj teraz odległości od lokalizacji. po zanzaczeniu miasta jest prośba o info w formie suwaka do jakiej odlegości szukać. Apka pobiera od użytkownika lokalizacje i szuka tylko w podanym obszarze
After play: dodaj godziny otwarcia w restauracjach i logo. Logo to serduszko przez które przechodzi widelec w stylu strzały amora. Dodaj mockujące zakładanie konta i login też mockujący.
After play: Stwórz embed wiadomości i bo to legalne akurat to wtedy na nałóż na to skórke CSS (wybrane: Google Maps Embed)
After play: Ale to nie tak, że kązdy użytkownikma tego używać a tylko z perspektywy serwera ma byctaki klucz

**Pitch:** Tinder dla jedzenia: wpisujesz miasto, mówisz z kim idziesz i na co masz ochotę, i swipe'ujesz prawdziwe knajpy, aż trafisz na match.

**Genre:** aplikacja do swipe'owania i odkrywania lokali *(inferred (strong))*

**Controls:** przeciąganie karty palcem/myszą (lewo odrzuć, prawo match), przyciski krzyżyk i widelec, tap w kartę przełącza zdjęcia, strzałki ← → na klawiaturze *(guessed)*

**Question:** Czy szybkie swipe'owanie prawdziwych lokali z Twojego miasta, przefiltrowanych pod towarzystwo i kolejkę, prowadzi do decyzji „gdzie jemy” szybciej i przyjemniej niż przeglądanie Google Maps? *(guessed)*

**Hooks:** decyzja o jedzeniu jako swipe; karta, która „rośnie” o zdjęcia posiłków od użytkowników; poziomy smakosza w profilu.

**Intent:** no goal to reach (aplikacja, nie gra) *(provisional)*

## Look and references
- Look: mobilny pionowy ekran; tło ciemna zieleń (#1f3a2e) z powtarzalnym wzorem jasnoszarych doodli (widelce, makaron nawinięty na widelec, trójkąty pizzy, listki, filiżanki); na środku jasna, zaokrąglona karta-prostokąt ze zdjęciem/ilustracją, nazwą, odległością i ocenami; na dole czerwony okrągły przycisk z krzyżykiem po lewej i zielony z widelcem po prawej; ikony jedzenia rysowane liniowo w SVG, nie emoji; przy matchu pełnoekranowe „Smacznego!” z widelcem wbijającym się w kartę *(signature detail: guessed)*; every figure drawn, no emoji, no plain circles.
- References: Tinder (swipe, stos kart, tap przełączający zdjęcia, ekran matcha); Google Maps (odnośnik z lokalizacją).
- View: 2D · Camera: pojedynczy pionowy ekran aplikacji z dolnym paskiem zakładek (Swipe, Mapa, Matche, Profil) *(guessed)*

## First minute
Ekran powitalny z doodlami: „Co na ząb?”, pole „Twoje miasto”, Dalej. Suwak „Jak daleko szukać?” i zgoda na lokalizację. Trzy szybkie kroki: z kim idziesz (Sam / Randka / Rodzina, duże kafle z ikonami), czy możesz poczekać w kolejce (Tak / Nie), na co masz ochotę (siatka ikon, wybór kilku). „Szukam knajp w <mieście>…”, potem pierwsza karta. Pierwszy swipe w lewo odlatuje z czerwonym stemplem NOPE; pierwszy w prawo daje „Smacznego!” i pinezkę na mapie z „Prowadź w Google Maps”. Hook płaci przy pierwszym matchu.

## Challenge
Aplikacja, nie gra: brak trudności. Napięcie daje skończona talia: gdy karty się skończą, aplikacja proponuje poluzować filtry („Dorzuć kolejkę?”, „Dodaj więcej kuchni”). Gdy Overpass nie odpowie lub miasto ma mało lokali, wkraczają przykładowe lokale z komunikatem. *(guessed)*

## Core loop
- Wybierasz miasto, towarzystwo, kolejkę i ochotę; aplikacja buduje talię lokali z OSM, ocenia i filtruje.
- Swipe'ujesz: lewo odrzuca, prawo to match, pinezka na mapie i wpis w „Moich matchach”.
- Idziesz zjeść, klikasz „Zjadłem!”: gwiazdki, opinia, zdjęcia.
- Twoja opinia i zdjęcia pojawiają się na karcie lokalu, a profil zdobywa punkty i kolejny poziom smakosza.

## Goal & fail state
- Sesja jest kompletna, gdy masz match na mapie i po zjedzeniu dodasz ocenę ze zdjęciem. Wyczerpana talia bez matcha prowadzi do propozycji poluzowania filtrów.

## Features
- [x] Onboarding: miasto, potem Sam / Randka / Rodzina, potem kolejka Tak/Nie, potem siatka ikon SVG jedzenia (pizza, burger, sushi, kebab, pierogi/polskie, azjatyckie, wege, kawa i ciasto, lody, steki)
- [x] Wyszukiwanie prawdziwych lokali z OpenStreetMap (Nominatim i Overpass) z mapowaniem tagów cuisine/amenity na ikony; przy błędzie przykładowe lokale
- [x] Punktacja i filtry: towarzystwo (randka, rodzina, sam według typu lokalu) i kolejka (lokale „z kolejkami” odpadają przy „nie czekam”)
- [x] Stos kart ze swipe'em (przeciąganie, przyciski krzyżyk i widelec, stemple NOPE i MNIAM, ekran „Smacznego!”); tap przełącza zdjęcia z kropkami na górze
- [x] Karta: ilustracja, nazwa, typ, odległość, szacowana kolejka, potem ocena Google (symulowana, oznaczona), potem ocena użytkowników Co na ząb?, potem 3 ostatnie opinie
- [x] Mapa (Leaflet i OSM) z pinezkami matchów oraz przyciskiem „Otwórz w Google Maps”
- [x] Moje matche z „Zjadłem!”: gwiazdki, opinia, zdjęcia posiłku (zapisywane w przeglądarce, zmniejszane), dokładane jako kolejne fotki karty
- [x] Odporne wyszukiwanie: wbudowane współrzędne dużych miast, Nominatim i Photon, kilka serwerów Overpass naraz, zapis lokali miasta na 7 dni, baner z powodem i „Spróbuj ponownie”
- [x] Zasięg i lokalizacja: po mieście suwak „Jak daleko szukać?” (300 m – 10 km, czas pieszo/autem), prośba o lokalizację; szukanie tylko w tym promieniu wokół Ciebie (albo od centrum, gdy brak zgody lub jesteś daleko), „X km od Ciebie” na kartach, obszar i Twoja pozycja na mapie, nawigacja Google Maps, „Zwiększ zasięg” na końcu talii
- [x] Godziny otwarcia na karcie: „Otwarte · do 22:00”, „zamyka się za 30 min”, „Zamknięte · otwiera jutro o 13:00” i rozwijany tydzień (z OSM opening_hours; przykładowe lokale mają przykładowe godziny)
- [x] Logo: serce przebite widelcem jak strzałą amora (ekran startowy, pasek górny, ikona karty przeglądarki)
- [x] Konto demo: ekran powitalny, zakładanie konta i logowanie z walidacją, tryb gościa, wylogowanie, dane osobno dla każdego konta, bez serwera
- [x] Oceny Google przez oficjalny Google Maps Embed: ramka z kartą lokalu na karcie (tylko na wierzchu), skórka CSS wyłącznie na obramowanie, jeden klucz właściciela w site.js dla wszystkich użytkowników; bez klucza zostaje szacunek
- [x] Profil: miasto (zmiana), statystyki, poziomy (Głodomór, Odkrywca smaków, Smakosz, Znawca smaków, Lokalny krytyk) z paskiem postępu *(names guessed)*

## Your systems
- wyszukiwanie lokali w mieście · in the slice
- odległość od lokalizacji i zasięg suwakiem · in the slice
- filtr towarzystwa (sam/randka/rodzina) · in the slice
- filtr kolejki · in the slice
- swipe · in the slice
- mapa i link do Google Maps · in the slice
- ocena i zdjęcia po zjedzeniu · in the slice
- profil z poziomami · in the slice
- oceny Google · in the slice (Google Maps Embed z kluczem; bez klucza szacunek)
- opinie innych użytkowników · thin stand-in *(guessed)*
- logowanie · thin stand-in (konto demo bez serwera)
- godziny otwarcia · in the slice

## Keep
- element muzyczny *(you said)* · pins: volume 0.4
- grafika *(you said)*

## Avoid
- emotikonki zamiast ikon (ikony rysowane w SVG)

## Out of scope
- prawdziwe konta na serwerze (logowanie przez internet, reset hasła): needs a server
- wspólna baza opinii i zdjęć na serwerze: needs a server (na razie przykładowe opinie innych i Twoje w przeglądarce)
- oceny Google w naszym własnym wyglądzie (Places API, płatne poza limitem): add it as a feature (plan: przejście na Google Maps API)
- natywna aplikacja na telefon: grow it (na razie strona mobilna w przeglądarce)

## Build order
1. Pełna ścieżka: onboarding, wyszukiwanie OSM, talia ze swipe'em, match, mapa, „Zjadłem!” z oceną i zdjęciami, karta ze zdjęciami, profil z poziomami.

---
**Kill condition:** jeśli po kilku sesjach swipe'owanie nie prowadzi do decyzji szybciej niż przeglądanie mapy *(guessed)*

**Who it's for / what they feel:** niezdecydowani głodni w mieście; ulga — „ktoś wybrał za mnie, ale po mojemu” *(guessed)*

**Games you love / don't:** Tinder (swipe i zdjęcia na karcie)
