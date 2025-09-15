# Projekt: Generowanie tabeli z TypeScript i Webpack

## Struktura projektu

- `public/index.html` – główny plik HTML (punkt wejścia, jak w React)
- `src/index.ts` – plik startowy aplikacji
- `src/components/Table.ts` – moduł do generowania tabeli
- `table-data.json` – przykładowe dane w formacie JSON
- `table-style.css` – dodatkowe style CSS
- `webpack.config.js` – konfiguracja Webpack
- `tsconfig.json` – konfiguracja TypeScript
- `package.json` – zależności i skrypty

## Jak uruchomić projekt

1. **Zainstaluj zależności** (w katalogu `task-3`):
   ```bash
   npm install
   ```
2. **Zbuduj projekt** (transpilacja TypeScript i bundling przez Webpack):
   ```bash
   npm run build
   ```
   Pliki wynikowe pojawią się w katalogu `dist`.
3. **Uruchom serwer lokalny** (np. Python, Live Server, http-server):
   ```bash
   python -m http.server
   ```
   lub
   ```bash
   npx http-server ./public
   ```
4. **Otwórz przeglądarkę** i przejdź do `http://localhost:8000/public/index.html` (lub odpowiedni port).

## Uwagi

- Do stylowania tabeli używany jest Tailwind CSS (CDN) oraz własny plik CSS.
- Dane pobierane są z pliku JSON przez fetch.

## Wymagania

- Node.js i npm
- TypeScript (`npm install -g typescript` jeśli globalnie)
- Webpack i ts-loader (instalowane przez npm install)

---
