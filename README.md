# Rossko — учёт точек

Одностраничное приложение для учёта точек по волнам за день с выгрузкой в CSV.
Работает офлайн (данные в `localStorage`), ставится как приложение на Android, iOS и Windows.

## Деплой на GitHub Pages

1. Создайте репозиторий на GitHub (например, `rossko-uchet`).
2. Загрузите в корень репозитория файлы:
   - `index.html`
   - `icon.svg`
   - `apple-touch-icon.svg`
   - `manifest.webmanifest`
3. Откройте **Settings → Pages**.
4. **Source**: `Deploy from a branch`; **Branch**: `main`; **Folder**: `/ (root)`.
5. Сохраните. Через ~1 минуту приложение откроется по адресу
   `https://<ваш-логин>.github.io/<имя-репозитория>/`

Имя файла `index.html` обязательно — GitHub Pages открывает его как главную страницу.

## Что уже работает

- **Android / Windows (Chrome, Edge)** — приложение устанавливается как PWA.
  Иконка берётся из `manifest.webmanifest` (SVG с `sizes: "any"`).
- **iOS / iPadOS (Safari)** — «Поделиться» → «На экран "Домой"».
  Иконка берётся из `apple-touch-icon.svg`. На iOS 13+ работает.
- **Вкладка браузера** — SVG-favicon в `icon.svg`.

## Опционально: PNG-иконки для старых устройств

iOS < 13 и старые Android не умеют SVG-иконки. Для них можно сгенерировать PNG:

| Файл                    | Размер  | Для кого             |
|-------------------------|---------|----------------------|
| `icon-192.png`          | 192×192 | Android              |
| `icon-512.png`          | 512×512 | Android              |
| `apple-touch-icon.png`  | 180×180 | iOS < 13             |
| `favicon-32x32.png`     | 32×32   | старые браузеры      |
| `favicon-16x16.png`     | 16×16   | старые браузеры      |
| `favicon.ico`           | 32×32   | legacy               |

Самый простой способ — [realfavicongenerator.net](https://realfavicongenerator.net/):
загрузите `icon.svg`, скачайте ZIP, распакуйте в корень репозитория и замените
блок `<link rel="icon">` в `index.html` на предложенный сервисом.

Или локально через ImageMagick:

```bash
magick icon.svg -resize 192x192 icon-192.png
magick icon.svg -resize 512x512 icon-512.png
magick apple-touch-icon.svg -resize 180x180 apple-touch-icon.png
magick icon.svg -resize 32x32 favicon-32x32.png
magick icon.svg -resize 16x16 favicon-16x16.png
