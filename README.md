# Mój Pingwinek AI — pakiet do publikacji z Androida

## Wgrywanie na GitHub z telefonu
1. Utwórz nowe repozytorium na GitHub, najlepiej **Private**, np. `moj-pingwinek-ai`.
2. W repozytorium wybierz **Add file → Upload files**.
3. Wgraj te cztery pliki z tego pakietu: `app.zip`, `build.sh`, `render.yaml`, `README.md`.
4. Zatwierdź przyciskiem **Commit changes**. Ważne: pliki muszą być bezpośrednio w głównym katalogu repozytorium.

`app.zip` zawiera cały kod aplikacji. `build.sh` rozpakowuje go podczas budowania na Render, więc nie musisz ręcznie przesyłać folderu `public`.

## Wdrożenie na Render
1. Zaloguj się do Render i połącz GitHub: https://dashboard.render.com/
2. Wybierz **New + → Blueprint**.
3. Wybierz repozytorium `moj-pingwinek-ai` i zatwierdź wdrożenie.
4. Gdy Render poprosi o `OPENAI_API_KEY`, wklej klucz API utworzony na https://platform.openai.com/api-keys . Jeśli nie poprosi, otwórz usługę → **Environment** → **Add Environment Variable** i dodaj `OPENAI_API_KEY`.
5. Zapisz zmiany i wykonaj ponowne wdrożenie, jeśli Render o to poprosi.

## Test
Po wdrożeniu otwórz `https://TWOJA-NAZWA.onrender.com/api/health`. Powinno pojawić się `ok: true` i `aiConfigured: true`. Następnie otwórz adres główny aplikacji.

## Instalacja na Androidzie
1. Otwórz adres aplikacji w Chrome.
2. Dotknij menu `⋮`.
3. Wybierz **Zainstaluj aplikację** lub **Dodaj do ekranu głównego**.

## Bezpieczeństwo i koszty
- Nie wpisuj klucza API do GitHub, plików aplikacji ani rozmowy z asystentem. Dodaj go wyłącznie w Render → Environment.
- Klucz API jest oddzielny od subskrypcji ChatGPT. API może generować osobne opłaty zależne od użycia.
- Repozytorium może pozostać prywatne; przy łączeniu Render nadaj mu dostęp do tego repozytorium.
- Darmowa usługa Render może usypiać się po okresie bezczynności.
