<div align="center">

<img src="https://ilaskeri.github.io/steam-currency-converter/favicon.svg" width="96" height="96" alt="Steam Currency Converter"/>

<h1>Steam Currency Converter</h1>

<p><b>Одна цена — в вашей валюте</b></p>

[![Release](https://img.shields.io/github/v/release/ILASKERI/steam-currency-converter?style=flat-square&color=3b82f6&label=версия)](https://github.com/ILASKERI/steam-currency-converter/releases/latest) [![Downloads](https://img.shields.io/github/downloads/ILASKERI/steam-currency-converter/total?style=flat-square&color=22c55e&label=скачиваний)](https://github.com/ILASKERI/steam-currency-converter/releases) [![Beta](https://img.shields.io/badge/бета-v1.3.2--beta.1-ff8a3d?style=flat-square)](https://ilaskeri.github.io/steam-currency-converter/whats-new.ru.html) [![Website](https://img.shields.io/badge/сайт-ilaskeri.github.io-6cc5f5?style=flat-square&logo=github&logoColor=white)](https://ilaskeri.github.io/steam-currency-converter/index.ru.html) [![License](https://img.shields.io/badge/лицензия-GPL_3.0-blue?style=flat-square)](LICENSE) [![English](https://img.shields.io/badge/README-English-9ca3af?style=flat-square)](README.md)

</div>

---

## 💡 О проекте

Steam показывает цены в валюте вашего аккаунта — и только в ней. Если аккаунт в тенге, а вы считаете в рублях, каждую цену приходится пересчитывать в голове.

**Steam Currency Converter** делает это за вас: рядом с ценой появляется та же сумма в валюте, которую вы выбрали. В магазине, в корзине, в списке желаемого, в кошельке. Скачали, положили папку, перезапустили Steam — и цены в вашей валюте.

> [!NOTE]
> **От автора:** я сделал этот плагин для себя и для друзей, чтобы не пересчитывать цены в голове. Плагин бесплатный, код открыт — пользуйтесь.

---

## 📥 Скачать

<div align="center">

| Версия | Что это | Ссылка |
|:---:|:---|:---:|
| ✅ **Стабильная** | Для всех. Обновляется сама | **[Скачать v1.3.1](https://github.com/ILASKERI/steam-currency-converter/releases/latest)** |
| 🧪 **Бета** | Новая сводка трат. Только руками | **[v1.3.2-beta.1](https://github.com/ILASKERI/steam-currency-converter/releases/tag/v1.3.2-beta.1)** |

[Все версии и что в них изменилось →](https://ilaskeri.github.io/steam-currency-converter/whats-new.ru.html)

</div>

### 📋 Что нужно

- **Steam** с [Millennium](https://millennium.patch.sc/) **3.5.0 или новее**
- **Windows или Linux**

---

## ✨ Что умеет

| Где | Что |
|---|---|
| Страницы игр и DLC | Цена без скидки и со скидкой |
| Корзина и список желаемого | Каждая цена в списке |
| Шапка клиента | Баланс кошелька рядом с аватаром |
| Удержанные суммы | Часть баланса, которую Steam держит, — тоже пересчитывается |

**Два режима показа:**
- **Рядом с ценой** — `19 999₸ ≈ 3 532 ₽`
- **Вместо цены** — `3 532 ₽`

**Ещё:**
- **Панель Alt+C** — валюта, режим показа и включение пересчёта одним нажатием. Панель можно перетащить, она запомнит место
- **Курс под указателем** — наведите на пересчитанную цену, увидите курс
- **49 валют** — от рубля и тенге до вона и бата
- **По-русски и по-английски** — язык как у вашего клиента Steam
- **Самообновление** — новая версия ставится одной кнопкой в панели

Курсы берутся с [open.er-api.com](https://www.exchangerate-api.com/) и кэшируются на сутки.

---

## 🛠 Установка

1. **Скачайте** zip из [Releases](https://github.com/ILASKERI/steam-currency-converter/releases/latest) и распакуйте.
2. **Найдите папку** `plugins` у Millennium:
   - Windows: `<путь к Steam>\millennium\plugins\`
   - Linux: `~/.local/share/millennium/plugins/`
3. **Положите туда** папку `steam-currency-converter`, чтобы `plugin.json` лежал в `plugins\steam-currency-converter\plugin.json`.
4. **Перезапустите Steam.**
5. **Включите плагин:** Millennium Settings → Plugins → **Steam Currency Converter** → Save.
6. **Перезапустите Steam ещё раз.**

> [!TIP]
> Два перезапуска — это не ошибка. Первый нужен, чтобы Millennium увидел папку. Второй — чтобы включить плагин.

Откройте любую страницу игры — цены пересчитаны.

---

## ⚙️ Настройки

Millennium Settings → Plugins → **Steam Currency Converter**:

- **Пересчитывать цены** — включено или выключено
- **Валюта** — во что пересчитывать
- **Режим показа** — рядом с ценой или вместо неё

Настройки применяются сразу, Steam перезапускать не нужно.

---

## ❓ Частые вопросы

<details>
<summary><b>Плагин меняет то, сколько с меня списывает Steam?</b></summary>

Нет. Плагин показывает пересчитанную сумму рядом с исходной. Списывается ровно то, что насчитает Steam в валюте вашего аккаунта. Пересчёт — оценка по курсу обмена, а не внутренний курс Steam.
</details>

<details>
<summary><b>За это не забанят?</b></summary>

Плагин не отправляет запросов к Steam и ничего не меняет на его серверах. Это другой вид для чисел, которые уже на вашем экране. Но это неофициальное ПО — решение вы принимаете сами.
</details>

<details>
<summary><b>Цены перестали пересчитываться</b></summary>

Проверьте, что плагин включён в настройках Millennium и что открыт `open.er-api.com` (прокси, файрвол). Затем перезагрузите страницу магазина. Если сервис недоступен, пересчёт просто прекращается — магазин работает как обычно.
</details>

<details>
<summary><b>Куда писать, если что-то не так</b></summary>

В [Issues](https://github.com/ILASKERI/steam-currency-converter/issues). Приложите скриншот и напишите, какая у вас версия Steam и Millennium.
</details>

Логи плагина:
- `<Steam>\millennium\logs\steam-currency-converter_log.log`
- `<Steam>\logs\webhelper_js.txt` — строки с `[mcc]`

---

## 🧪 Бета

В бете — новая сводка трат на странице истории покупок: кольцо с общей суммой, выбор года и одна кнопка, которая загружает всю историю.

> [!WARNING]
> Бета — предрелиз. Обновлятор её не предлагает и сам не ставит. Настройки плагина она сохраняет; вернуться на стабильную версию можно, поставив [последний релиз](https://github.com/ILASKERI/steam-currency-converter/releases/latest) так же, как в инструкции выше.

[Что нового в бете и как её поставить →](https://ilaskeri.github.io/steam-currency-converter/whats-new/v1.3.2-beta.1.ru.html)

---

## 🛡 Безопасность

> [!CAUTION]
> Плагины для клиента вызывают вопросы. Отвечу прямо.

- **Плагин только читает цены,** которые уже есть на странице, и подписывает рядом пересчитанные. Он не трогает ваш аккаунт и не отправляет ничего в Steam.
- **Код открыт.** Всё, что делает плагин, можно прочитать в этом репозитории.
- **К каждой сборке публикуется контрольная сумма** SHA-256 — файл можно сверить.
- **Единственный внешний сервис** — open.er-api.com, откуда берутся курсы валют.

---

## 🧑‍💻 Разработчикам

Нужен [Bun](https://bun.com/) 1.0 или новее.

```bash
git clone https://github.com/ILASKERI/steam-currency-converter.git
cd steam-currency-converter
bun install
bun run build
```

Сборка ложится в `.millennium/Dist/`. Чтобы поставить, скопируйте в папку `plugins`:

```
steam-currency-converter/
├── plugin.json
├── backend/
│   ├── main.lua
│   └── rpc_functions.lua
└── .millennium/Dist/
    ├── index.js      # панель настроек и пересчёт кошелька
    └── webkit.js     # пересчёт цен на страницах магазина
```

Правки в Lua требуют полного перезапуска Steam. JS-сборки подхватываются при перезагрузке интерфейса.

**Как это работает:**
- **webkit-скрипт** встраивается в страницы магазина, находит текст с ценами и пересчитывает его по курсу от бэкенда.
- **Lua-бэкенд** скачивает курсы, кэширует их и отдаёт по запросу.
- **frontend-модуль** находит баланс кошелька в главном окне Steam и пересчитывает его.

Сторонние библиотеки и их лицензии — в [THIRD_PARTY_LICENSES.md](THIRD_PARTY_LICENSES.md).

---

## 📜 Лицензия

**GPL-3.0**, автор — LASKER. Пользуйтесь, меняйте, распространяйте — производные проекты тоже должны быть открыты под GPL-3.0. Полный текст — в [LICENSE](LICENSE).

> [!CAUTION]
> ### Предлагайте изменения в оригинал
>
> Разрозненные версии вредят всем: пользователи путаются, какой плагин настоящий, обновления и исправления до них не доходят, а имя плагина размывается.
>
> **Есть идея, улучшение или найден баг — откройте Pull Request или напишите в Issues.** Я отвечаю всем, и стоящее изменение включу с указанием вашего авторства. Так ваш вклад увидят все пользователи.
>
> Код открыт под GPL-3.0. Если вы всё же делаете изменённую сборку, она должна оставаться честной к тем, кто её ставит:
>
> 1. **Не выдавайте её за оригинал.** Меняете код — назовите проект иначе. Имя **Steam Currency Converter**, его знак и промо-материалы принадлежат оригиналу.
> 2. **Пометьте, что это не оригинал:** в заголовке окна и в «О программе» — `(fork of Steam Currency Converter by LASKER)`, а при первом запуске — уведомление, что сборка неофициальная.
> 3. **Поменяйте идентификатор приложения**, чтобы изменённая версия не могла затереть оригинал и не обновлялась из этого репозитория.
> 4. **Имя автора и название плагина** не используются для рекламы и сбора средств на другой проект.
> 5. **Опубликовали сборку — опубликуйте и её исходный код.**
>
> <p align="center">
> <a href="https://github.com/ILASKERI/steam-currency-converter/pulls"><img src="https://img.shields.io/badge/Предложить%20изменение-238636?style=for-the-badge&logo=github&logoColor=white" alt="Pull Request"/></a>
> &nbsp;
> <a href="https://github.com/ILASKERI/steam-currency-converter/issues"><img src="https://img.shields.io/badge/Написать%20о%20проблеме-26A5E4?style=for-the-badge&logo=github&logoColor=white" alt="Issues"/></a>
> </p>

---

<div align="center">
  <sub>Сделано для тех, кто считает в другой валюте</sub><br/>
  <sub>v1.3.1 · 2026</sub>
</div>
