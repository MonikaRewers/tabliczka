# Jak wydać Tabliczkę w App Store i Google Play

Ten folder to gotowa aplikacja na iPhone'a i Androida, zbudowana z tej samej Tabliczki co strona www.
W wersji ze sklepu:

- całą grę można wypróbować za darmo przez 5 dni (na iPhonie przez darmowy zakup `proba_5_dni`, na Androidzie liczone na telefonie), potem wszystko jest w pełnej wersji,
- pełną wersję kupuje się w sklepie Apple albo Google, a nie kodem ani przez Stripe,
- przed zakupem jest bramka dla rodzica (działanie typu 23 × 17),
- nie ma licznika wejść ani żadnych połączeń z internetem poza sklepem,
- czcionki są w aplikacji, więc wszystko działa bez internetu.

Strona www działa dalej po staremu, z kodami i Stripe.

Teksty, zrzuty ekranu i grafiki do sklepów są w folderze `sklepy/`.

---

## Część 1. Konta (tylko raz, ok. 1–2 dni czekania)

### Apple
1. Wejdź na https://developer.apple.com/programs/enroll/ i zapisz się jako **osoba prywatna (Individual)**. Koszt: 99 USD rocznie. Weryfikacja trwa zwykle 1–2 dni.
2. Po akceptacji wejdź na https://appstoreconnect.apple.com → **Umowy, podatki i bankowość** i podpisz umowę **Paid Apps**. Dodaj konto bankowe i formularz podatkowy. Bez tego zakup w aplikacji nie zadziała.

### Google
1. Wejdź na https://play.google.com/console/signup i załóż konto **osobiste**. Koszt: 25 USD jednorazowo. Google poprosi o dowód tożsamości.
2. W Play Console → **Ustawienia → Profil płatności** załóż profil sprzedawcy (potrzebny do zakupu w aplikacji).
3. Uwaga: nowe konto osobiste musi przed publikacją zrobić **test zamknięty: co najmniej 12 osób przez 14 dni bez przerwy**. Zbierz 12 adresów Gmail (rodzina, znajomi, nauczyciele), najlepiej zapas 15–20 osób.

---

## Część 2. Programy na Macu (tylko raz)

1. **Xcode**: zainstaluj z Mac App Store (duży, ok. godziny).
2. **Node.js**: pobierz wersję **24 LTS** z https://nodejs.org i zainstaluj.
3. **Android Studio**: pobierz z https://developer.android.com/studio i zainstaluj. Przy pierwszym uruchomieniu wybierz „Standard” i poczekaj, aż pobierze resztę.
4. Pobierz ten projekt z GitHuba: na stronie https://github.com/monikarewers/tabliczka kliknij **Code → Download ZIP** i rozpakuj (albo użyj GitHub Desktop).
5. Otwórz **Terminal**, wpisz `cd ` (ze spacją), przeciągnij do okna folder `sklep` i naciśnij Enter. Potem wpisz:

```
npm install
```

> Te kroki może za Ciebie zrobić Claude na Twoim Macu. Wystarczy napisać w wątku, że programy są zainstalowane.

---

## Część 3. iPhone (App Store)

1. W Terminalu, w folderze `sklep`, wpisz `npm run ios`. Otworzy się Xcode.
2. W Xcode kliknij po lewej **App** (niebieska ikona) → zakładka **Signing & Capabilities**:
   - **Team**: wybierz swoje konto Apple Developer,
   - kliknij **+ Capability** i dodaj **In-App Purchase**.
3. W App Store Connect → **Aplikacje → +  → Nowa aplikacja**:
   - Platforma iOS, nazwa „Mattaboo – tabliczka mnożenia”, język polski,
   - Bundle ID: `pl.mrewers.tabliczka`, SKU: `tabliczka`.
4. W nowej aplikacji → **Zakupy w aplikacji** (In-App Purchases) → **+**:
   - typ **Niekonsumpcyjny (Non-Consumable)**, identyfikator `pelna_wersja`, cena 19,99 zł (Apple) albo 19,90 zł (Google),
   - nazwa i opis z pliku `sklepy/opisy-do-sklepow.md`, zrzut ekranu ekranu zakupu (zrób go na telefonie).
   - drugi zakup: też **Niekonsumpcyjny**, identyfikator `proba_5_dni`, cena **0 zł (bezpłatny)**, nazwa „5 dni za darmo” (dane w tym samym pliku).
5. W Xcode: u góry wybierz urządzenie **Any iOS Device**, potem menu **Product → Archive**. Po chwili kliknij **Distribute App → App Store Connect → Upload**.
6. Po ok. 15 minutach wersja pojawi się w **TestFlight**. Zainstaluj ją na swoim iPhonie i sprawdź zakup (w TestFlight zakup jest darmowy, testowy).
7. W App Store Connect uzupełnij kartę aplikacji tekstami i zrzutami z folderu `sklepy/`:
   - **Prywatność aplikacji**: „Nie zbieramy danych”,
   - **Kategoria**: Edukacja, zaznacz **Dla dzieci → 6–8 lat**,
   - przy wersji dodaj zakupy `pelna_wersja` i `proba_5_dni` i kliknij **Dodaj do recenzji**.
8. Recenzja trwa zwykle 1–3 dni.

---

## Część 4. Android (Google Play)

1. W Terminalu, w folderze `sklep`, wpisz `npm run android`. Otworzy się Android Studio. Poczekaj, aż skończy „Gradle sync” (pasek na dole).
2. Menu **Build → Generate Signed App Bundle or APK → Android App Bundle → Next → Create new…**:
   - zapisz plik klucza w bezpiecznym miejscu (np. `tabliczka-klucz.jks` na pendrive i w chmurze), wymyśl hasło i **zapisz je**. Bez tego klucza nie wydasz już aktualizacji.
   - wybierz **release** i **Create**. Plik `.aab` będzie w `android/app/release/`.
3. W Play Console → **Utwórz aplikację**: nazwa „Mattaboo – tabliczka mnożenia”, język polski, Aplikacja, Bezpłatna.
4. **Testowanie → Test zamknięty → Utwórz wersję**, wgraj plik `.aab`. Dodaj listę testerów (adresy Gmail) i wyślij im link do testu. Od tej chwili liczy się 14 dni.
5. Teraz (po wgraniu pliku) w **Zarabianie → Produkty → Produkty w aplikacji** utwórz produkt `pelna_wersja`, cena 19,99 zł (Apple) albo 19,90 zł (Google), i go aktywuj.
6. Uzupełnij w **Panelu → Konfiguracja aplikacji**: polityka prywatności, Bezpieczeństwo danych (nie zbieramy danych), Grupa docelowa (6–8 i 9–12), reklamy: nie, klasyfikacja treści. Odpowiedzi są w `sklepy/opisy-do-sklepow.md`.
7. **Główna karta sklepu**: opis, ikona `sklepy/google-ikona-512.png`, grafika `sklepy/google-grafika-1024x500.png`, zrzuty `sklepy/zrzuty/android-*.png`.
8. Po 14 dniach testu kliknij **Złóż wniosek o dostęp do wersji produkcyjnej** i odpowiedz na kilka pytań o test. Potem wydaj wersję produkcyjną.

---

## Gdy zmienisz Tabliczkę

Wersja do sklepu buduje się z głównego pliku `index.html`. Po zmianie:

1. podnieś numer wersji (Xcode: **App → General → Version**, Android: `versionCode` i `versionName` w `android/app/build.gradle`),
2. `npm run ios` albo `npm run android` i wyślij nową wersję jak wyżej.
