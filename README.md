# Mój Pingwinek AI

Mobilna aplikacja webowa (PWA) z interfejsem rozmowy, historią zapisywaną lokalnie i funkcjami głosowymi przeglądarki.

## Wdrożenie na Render

Repozytorium zawiera `render.yaml`. W Render wybierz **New → Blueprint**, połącz GitHub i wskaż repozytorium. Po utworzeniu usługi ustaw w **Environment**:

- `OPENAI_API_KEY` — klucz API OpenAI (sekret; nie commituj go do repozytorium),
- `OPENAI_MODEL` — model dostępny na Twoim koncie API; domyślnie `gpt-5.5`.

Zapisz zmiany i wykonaj redeploy. Sprawdź endpoint `/api/health`.

## Lokalnie

Wymaga Node.js 20+. Uruchom `npm install`, skopiuj `.env.example` do `.env`, uzupełnij zmienne środowiskowe, a następnie uruchom `npm start`. Tryb developerski z automatycznym restartem serwera: `npm run dev`.

## Android

Po wdrożeniu pod HTTPS otwórz adres w Chrome na Androidzie → menu ⋮ → **Zainstaluj aplikację** / **Dodaj do ekranu głównego**.

## Funkcje i ograniczenia

- responsywny interfejs PWA z manifestem, ikonami i service workerem,
- wybór imienia pingwinka, nastroju, rozmowa, minigra oraz interfejs ustawień,
- rozmowa przez OpenAI Responses API; klucz API pozostaje po stronie serwera,
- historia rozmów jest przechowywana lokalnie na urządzeniu, bez kont i synchronizacji,
- rozpoznawanie i synteza mowy zależą od przeglądarki i jej uprawnień.

Render Free może usypiać usługę po okresie bezczynności. Korzystanie z OpenAI API jest rozliczane oddzielnie i nie jest objęte subskrypcją ChatGPT.
