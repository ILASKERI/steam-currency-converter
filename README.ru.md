# Steam Currency Converter

[![EN](https://img.shields.io/badge/README-English-blue)](README.md)
[![Website](https://img.shields.io/badge/Website-ilaskeri.github.io%2Fsteam--currency--converter-6cc5f5?logo=github&logoColor=white)](https://ilaskeri.github.io/steam-currency-converter/index.ru.html)
[![Checksums](https://img.shields.io/badge/SHA--256-verified-brightgreen?logo=bitwarden&logoColor=white)](../../releases)
[![Release](https://img.shields.io/github/v/release/ILASKERI/steam-currency-converter)](../../releases)
[![License](https://img.shields.io/github/license/ILASKERI/steam-currency-converter)](LICENSE)
[![Stars](https://img.shields.io/github/stars/ILASKERI/steam-currency-converter)](../../stargazers)

Плагин для [Millennium](https://github.com/SteamClientHomebrew/Millennium), который показывает цены магазина Steam и баланс кошелька в выбранной вами валюте.

Если ваш аккаунт в тенге, евро, рублях или любой другой валюте — плагин конвертирует всё в удобную: доллары, рубли, евро и ещё 40+ валют, по актуальным курсам.

## Что конвертируется

| Где | Что |
|---|---|
| Страницы магазина Steam (в клиенте) | Цены игр, DLC, скидки, корзина, список желаемого |
| Шапка клиента Steam | Баланс кошелька рядом с аватаркой |
| Страница истории покупок | Сводка трат с разбивкой по годам |

Два режима отображения:

- **Рядом с оригиналом** — `190,45€ ≈ $224.14`
- **Заменить цену** — `$224.14`

Дополнительно:

- **Быстрая панель Alt+C** (или летающая кнопка с символом валюты) — смена валюты, включение/выключение и режим отображения без захода в настройки. Перетаскивается, запоминает позицию
- **Тултип с курсом** — наведи на конвертированную цену, увидишь использованный курс
- **Сводка истории покупок** — блок сверху страницы истории: общая сумма, график-столбцы по годам в стиле Steam и кнопка «Загрузить ещё» одним кликом
- **Проверка обновлений** — футер панели проверяет GitHub на новые релизы
- Пара секретов, которые мы не будем спойлерить

Курсы валют берутся с [open.er-api.com](https://www.exchangerate-api.com/) и кэшируются на 24 часа. Язык интерфейса (RU/EN) подстраивается под язык клиента Steam.

## Требования

- Steam с установленным [Millennium](https://millennium.patch.sc/) **v3.5.0 или новее**

## Установка (для пользователей)

1. Скачайте архив с плагином и распакуйте его.
2. Найдите папку `plugins` вашего Millennium:
   - **Windows:** `<путь к Steam>\millennium\plugins\` (например `C:\Program Files (x86)\Steam\millennium\plugins\`)
   - **Linux:** `~/.local/share/millennium/plugins/`
3. Скопируйте туда папку `steam-currency-converter` — так, чтобы файл `plugin.json` лежал по пути `plugins\steam-currency-converter\plugin.json`.
4. Полностью перезапустите Steam.
5. Откройте настройки Millennium → Плагины → включите **Steam Currency Converter** → нажмите Save.
6. Ещё раз перезапустите Steam.

Готово! Откройте страницу любой игры в магазине — цены будут конвертироваться.

## Настройка

Откройте настройки Millennium → Плагины → **Steam Currency Converter**:

- **Конвертировать цены** — включить/выключить плагин
- **Целевая валюта** — в какую валюту конвертировать (USD, EUR, RUB, KZT и др.)
- **Режим отображения** — показывать конвертированную цену рядом с оригиналом или заменять её

Настройки применяются на лету, перезапускать Steam не нужно (максимум — пара секунд).

## Сборка из исходников (для разработчиков)

Нужен [Bun](https://bun.com/) >= 1.0.

```bash
git clone <этот репозиторий>
cd steam-currency-converter
bun install
bun run build
```

Собранные файлы появятся в `.millennium/Dist/`. Скопируйте содержимое проекта (см. список ниже) в папку `plugins` Millennium:

```
steam-currency-converter/
├── plugin.json
├── backend/
│   ├── main.lua
│   └── rpc_functions.lua
└── .millennium/Dist/
    ├── index.js      # панель настроек + конвертер баланса (CDP)
    └── webkit.js     # конвертер цен на страницах магазина
```

После изменения Lua-файлов требуется полный перезапуск Steam; JS-бандлы подхватываются при перезагрузке интерфейса (или страницы магазина).

## Как это работает

- **webkit-скрипт** внедряется в страницы магазина Steam, находит текстовые узлы с ценами и конвертирует их по курсам из бэкенда.
- **Lua-бэкенд** скачивает курсы валют, кэширует их и отдаёт по запросу.
- **Frontend-модуль** через Chrome DevTools Protocol находит элемент баланса кошелька в главном окне Steam и конвертирует его.

## Устранение неполадок

- **Цены не конвертируются** — проверьте, что плагин включён в настройках Millennium и Steam был перезапущен после установки.
- **Логи плагина:**
  - Бэкенд: `<Steam>\millennium\logs\steam-currency-converter_log.log`
  - Webkit/frontend: `<Steam>\logs\webhelper_js.txt` (строки с `[mcc]` и `[mcc-fe]`)
- **Курсы не грузятся** — проверьте доступ к `open.er-api.com` (прокси/файрвол). При недоступности API плагин не сломает страницу — просто временно не будет конвертировать.

## Лицензия

Код плагина распространяется по лицензии **GPL-3.0** (автор — LASKER): можно свободно использовать, изменять и распространять, но производные проекты также должны быть открытыми под GPL-3.0 — закрыть код и продавать его «как свой» нельзя. Полный текст — в файле [LICENSE](LICENSE).

Лицензии встроенных сторонних библиотек — в [THIRD_PARTY_LICENSES.md](THIRD_PARTY_LICENSES.md).
