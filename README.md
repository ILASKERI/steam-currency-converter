<div align="center">

<img src="https://ilaskeri.github.io/steam-currency-converter/favicon.svg" width="96" height="96" alt="Steam Currency Converter"/>

<h1>Steam Currency Converter</h1>

<p><b>See every Steam price in your own currency</b></p>

[![Release](https://img.shields.io/github/v/release/ILASKERI/steam-currency-converter?style=flat-square&color=3b82f6&label=version)](https://github.com/ILASKERI/steam-currency-converter/releases/latest) [![Downloads](https://img.shields.io/github/downloads/ILASKERI/steam-currency-converter/total?style=flat-square&color=22c55e&label=downloads)](https://github.com/ILASKERI/steam-currency-converter/releases) [![Beta](https://img.shields.io/badge/beta-v1.3.1--beta.1-ff8a3d?style=flat-square)](https://ilaskeri.github.io/steam-currency-converter/whats-new.html) [![Website](https://img.shields.io/badge/website-ilaskeri.github.io-6cc5f5?style=flat-square&logo=github&logoColor=white)](https://ilaskeri.github.io/steam-currency-converter/) [![License](https://img.shields.io/badge/license-GPL_3.0-blue?style=flat-square)](LICENSE) [![Русский](https://img.shields.io/badge/README-%D0%A0%D1%83%D1%81%D1%81%D0%BA%D0%B8%D0%B9-red?style=flat-square)](README.ru.md)

</div>

---

## 💡 About

Steam shows every price in your account's currency, and only in it. If your account is in tenge but you think in rubles, you end up converting every price in your head.

**Steam Currency Converter** does it for you: next to each price it shows the same amount in the currency of your choice. In the store, in the cart, in the wishlist, in your wallet. Download it, drop the folder in place, restart Steam — and every price is in your currency.

> [!NOTE]
> **From the author:** I made this plugin for myself and my friends, so that we wouldn't have to convert prices in our heads. It's free and the code is open — use it.

---

## 📥 Download

<div align="center">

| Version | What it is | Link |
|:---:|:---|:---:|
| ✅ **Stable** | For everyone. Updates itself | **[Download v1.3.0](https://github.com/ILASKERI/steam-currency-converter/releases/latest)** |
| 🧪 **Beta** | The new spending summary. Manual install | **[v1.3.1-beta.1](https://github.com/ILASKERI/steam-currency-converter/releases/tag/v1.3.1-beta.1)** |

[Every version and what changed →](https://ilaskeri.github.io/steam-currency-converter/whats-new.html)

</div>

### 📋 Requirements

- **Steam** with [Millennium](https://millennium.patch.sc/) **3.5.0 or newer**
- **Windows or Linux**

---

## ✨ Features

| Where | What |
|---|---|
| Game and DLC pages | Full price and sale price |
| Cart and wishlist | Every price in the list |
| Client header | Wallet balance next to your avatar |
| Held funds | The part of your balance that's on hold, converted too |

**Two display modes:**
- **Next to the price** — `19 999₸ ≈ 3 532 ₽`
- **Instead of the price** — `3 532 ₽`

**Also:**
- **Alt+C panel** — currency, display mode and an on/off switch, one keystroke away. Drag it wherever you like; it stays there
- **Rate under the pointer** — hover a converted price to see the rate it was converted at
- **49 currencies** — from the ruble and the tenge to the won and the baht
- **English and Russian** — the plugin follows the language of your Steam client
- **Self-update** — a new version installs with one click right in the panel

Rates come from [open.er-api.com](https://www.exchangerate-api.com/) and are cached for 24 hours.

---

## 🛠 Install

1. **Download** the zip from [Releases](https://github.com/ILASKERI/steam-currency-converter/releases/latest) and unpack it.
2. **Find** Millennium's `plugins` folder:
   - Windows: `<path to Steam>\millennium\plugins\`
   - Linux: `~/.local/share/millennium/plugins/`
3. **Copy** the `steam-currency-converter` folder there, so that `plugin.json` ends up at `plugins\steam-currency-converter\plugin.json`.
4. **Restart Steam.**
5. **Enable the plugin:** Millennium Settings → Plugins → **Steam Currency Converter** → Save.
6. **Restart Steam once more.**

> [!TIP]
> Two restarts is not a mistake. The first one lets Millennium see the folder. The second one enables the plugin.

Open any game page — the prices are converted.

---

## ⚙️ Settings

Millennium Settings → Plugins → **Steam Currency Converter**:

- **Convert prices** — on or off
- **Target currency** — what to convert into
- **Display mode** — next to the original, or replacing it

Settings apply immediately; there's no need to restart Steam.

---

## ❓ FAQ

<details>
<summary><b>Does it change what Steam charges me?</b></summary>

No. The plugin shows the converted amount next to the original. You're charged exactly what Steam calculates in your account's currency. The conversion is an estimate at the exchange rate, not Steam's own rate.
</details>

<details>
<summary><b>Can I get banned for it?</b></summary>

The plugin sends no requests to Steam and changes nothing on its servers. It's just another view of numbers that are already on your screen. It is still unofficial software, so the decision is yours.
</details>

<details>
<summary><b>Prices stopped converting</b></summary>

Make sure the plugin is enabled in Millennium settings and that `open.er-api.com` is reachable (proxy, firewall). Then reload the store page. If the service is down, conversion simply pauses — the store keeps working as usual.
</details>

<details>
<summary><b>Where do I report a problem?</b></summary>

In [Issues](https://github.com/ILASKERI/steam-currency-converter/issues). Attach a screenshot and mention your Steam and Millennium versions.
</details>

Plugin logs:
- `<Steam>\millennium\logs\steam-currency-converter_log.log`
- `<Steam>\logs\webhelper_js.txt` — the lines with `[mcc]`

---

## 🧪 Beta

The beta brings a new spending summary to the purchase history page: a ring with the total, a year picker, and a single button that loads your entire history.

> [!WARNING]
> The beta is a pre-release. The updater doesn't offer it and doesn't install it. Your plugin settings are kept; to go back to the stable version, install [the latest release](https://github.com/ILASKERI/steam-currency-converter/releases/latest) the same way as above.

[What's new in the beta and how to install it →](https://ilaskeri.github.io/steam-currency-converter/whats-new/v1.3.1-beta.1.html)

---

## 🛡 Safety

> [!CAUTION]
> Plugins for the client raise questions. Here's a straight answer:

- **The plugin only reads prices** that are already on the page and writes the converted ones next to them. It doesn't touch your account and sends nothing to Steam.
- **The code is open.** Everything the plugin does can be read in this repository.
- **Every build ships with a SHA-256 checksum,** so the file can be verified.
- **The only external service** is open.er-api.com, where the rates come from.

---

## 🧑‍💻 For developers

Requires [Bun](https://bun.com/) 1.0 or newer.

```bash
git clone https://github.com/ILASKERI/steam-currency-converter.git
cd steam-currency-converter
bun install
bun run build
```

The build lands in `.millennium/Dist/`. To install it, copy the following into the `plugins` folder:

```
steam-currency-converter/
├── plugin.json
├── backend/
│   ├── main.lua
│   └── rpc_functions.lua
└── .millennium/Dist/
    ├── index.js      # settings panel and wallet conversion
    └── webkit.js     # price conversion on store pages
```

Changes to Lua need a full restart of Steam. JS bundles are picked up when the interface reloads.

**How it works:**
- The **webkit script** is injected into store pages, finds price text and converts it using rates from the backend.
- The **Lua backend** downloads the rates, caches them and serves them on request.
- The **frontend module** finds the wallet balance in the main Steam window and converts it.

Third-party licenses are listed in [THIRD_PARTY_LICENSES.md](THIRD_PARTY_LICENSES.md).

---

## 📜 License

**GPL-3.0**, by LASKER. Use it, modify it, share it — derivative projects must stay open under GPL-3.0 as well. Full text in [LICENSE](LICENSE).

> [!CAUTION]
> ### Bring your changes to the original
>
> Separate versions hurt everyone: users can't tell which plugin is the real one, updates and fixes never reach them, and the plugin's name gets diluted.
>
> **Have an idea, an improvement, or found a bug? Open a Pull Request or write in Issues.** I answer everyone, and a worthwhile change goes in with your name on it — so every user sees your work.
>
> The code is open under GPL-3.0. If you do make a modified build, keep it honest with the people who install it:
>
> 1. **Don't pass it off as the original.** If you change the code, give your project another name. The name **Steam Currency Converter**, its logo and promo materials belong to the original.
> 2. **Mark it as unofficial:** `(fork of Steam Currency Converter by LASKER)` in the window title and in About, plus a first-run notice that the build is unofficial.
> 3. **Change the application identifier** so that a modified version can never overwrite the original or update from this repository.
> 4. **Don't use the author's name or the plugin's name** to advertise or raise funds for another project.
> 5. **Publish a build — publish its source too.**
>
> <p align="center">
> <a href="https://github.com/ILASKERI/steam-currency-converter/pulls"><img src="https://img.shields.io/badge/Propose%20a%20change-238636?style=for-the-badge&logo=github&logoColor=white" alt="Pull Request"/></a>
> &nbsp;
> <a href="https://github.com/ILASKERI/steam-currency-converter/issues"><img src="https://img.shields.io/badge/Report%20a%20problem-26A5E4?style=for-the-badge&logo=github&logoColor=white" alt="Issues"/></a>
> </p>

---

<div align="center">
  <sub>Made for those who count in another currency</sub><br/>
  <sub>v1.3.0 · 2026</sub>
</div>
