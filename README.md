# Mój Pingwinek AI

Mobilna aplikacja webowa (PWA) z prostym interfejsem rozmowy.

## Wdrożenie na Render
Repozytorium zawiera plik `render.yaml`. W Render wybierz **New + → Blueprint**, połącz GitHub i wskaż to repozytorium. Render odczyta konfigurację i utworzy usługę webową.

Po utworzeniu usługi dodaj w **Environment**:
- `OPENAI_API_KEY` – klucz API OpenAI (sekret, nie commituj go do repozytorium)
- `OPENAI_MODEL` – model dostępny na Twoim koncie API, domyślnie `gpt-5.5`

Zapisz zmiany i wykonaj redeploy. Sprawdź `/api/health`.

## Lokalnie
Wymaga Node.js 20+. Uruchom `npm install`, ustaw zmienne środowiskowe, następnie `npm start`.

## Android
Po wdrożeniu pod HTTPS otwórz adres w Chrome na Androidzie → menu ⋮ → **Zainstaluj aplikację** / **Dodaj do ekranu głównego**.

Uwaga: rozmowa AI wymaga ważnego klucza API i modelu dostępnego w projekcie API. Rozpoznawanie mowy zależy od przeglądarki. Dane rozmów są obecnie lokalne na urządzeniu.
