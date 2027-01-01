# WolfBot Community

<p align="center">
  <img src=".github/assets/social-preview.png" alt="WolfBot Community — One Platform. Every Market." width="160" />
</p>

<h3 align="center">One Platform. Every Market.</h3>

<p align="center">
  <strong>Crypto exchanges and MT5 — Forex, Gold, Indices — unified in one trading platform: one interface, one risk engine, one portfolio.</strong>
</p>
<p align="center">
  The same trading engine as WolfBot Cloud. A free, self-hosted unified trading platform for Windows and Linux.
</p>
<p align="center">
  Plus <strong>Live Translate</strong> — free, local, real-time AI speech &amp; text translation across 52 languages, on any browser tab (Teams, Meet, Zoom, YouTube, livestreams, X) — and an <strong>MCP AI Agent</strong> interface for connecting AI agents (e.g. Claude) under owner-defined, policy-controlled trading limits.
</p>

<p align="center">
  <a href="https://community.wolfbot.io/download">
    <img src="https://img.shields.io/badge/Download-WolfBot%20Community-00C9E8?style=for-the-badge" alt="Download WolfBot Community" />
  </a>
</p>

<p align="center">
  <a href="https://community.wolfbot.io">Website</a> ·
  <a href="https://community.wolfbot.io/getting-started">Getting Started</a> ·
  <a href="https://community.wolfbot.io/docs">Documentation</a> ·
  <a href="https://github.com/wolfbot-io/wolfbot-community/releases">Latest Release</a> ·
  <a href="https://github.com/wolfbot-io/wolfbot-community/discussions">Discussions</a> ·
  <a href="https://t.me/wolfbot_community">Telegram</a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/channel-latest%20public%20release-00C9E8" alt="Latest Public Release" />
  <img src="https://img.shields.io/badge/releases-signed-0e8a16" alt="Signed Releases" />
  <img src="https://img.shields.io/badge/checksums-SHA256%20published-0e8a16" alt="SHA256 published" />
  <img src="https://img.shields.io/badge/platform-Linux-FCC624?logo=linux" alt="Linux" />
  <img src="https://img.shields.io/badge/platform-Windows%20(public%20beta)-FCC624?logo=windows" alt="Windows (public beta)" />
  <img src="https://img.shields.io/badge/markets-Crypto%20%2B%20Futures%20%2B%20MT5-orange" alt="Markets" />
  <a href="https://community.wolfbot.io/tools/live-translate"><img src="https://img.shields.io/badge/AI-Live%20Translate%20(52%20languages)-7C3AED" alt="Live Translate — real-time AI translation, 52 languages" /></a>
  <img src="https://img.shields.io/badge/AI-MCP%20Agent%20Interface-3B82F6" alt="MCP AI Agent interface — policy-controlled agent trading" />
  <img src="https://img.shields.io/github/downloads/wolfbot-io/wolfbot-community/total" alt="Downloads" />
  <img src="https://img.shields.io/github/discussions/wolfbot-io/wolfbot-community" alt="Discussions" />
  <a href="https://t.me/wolfbot_community"><img src="https://img.shields.io/badge/Telegram-Join%20chat-26A5E4?logo=telegram&logoColor=white" alt="Join our Telegram group" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-green" alt="License: MIT" /></a>
</p>

---

## Latest Release — v0.1.0-beta.25

WolfBot Community **v0.1.0-beta.25** is the latest public release of the free self-hosted trading platform. It records trades that close on the exchange itself, starts reliably after a reboot, makes MT5 setup dependable, explains why Strategy Builder bots did or did not enter, and fixes KuCoin and BingX account connection. The Windows installer is still v0.1.0-beta.20.

Highlights:

- **Exchange-side closes recorded** — positions closed outside WolfBot now appear in your history, even with Trailing off (`WOLFBOT_EXTERNAL_CLOSE_SYNC=0` disables).
- **Reliable start after a reboot** — only missing images are downloaded, with retries while the network comes up.
- **Dependable MT5 setup** — release-matched terminal and bridge images, verified at install and fetched again on connect if missing.
- **Strategy Builder transparency** — the latest check per symbol with rule values and the reason for entering or not.
- **Account connection fixes** — KuCoin Classic/Unified detection, BingX permission checks, Bitget copy-trading lead accounts on Unified Account.
- **Bybit API key alerts** — one clear Telegram message when a key expires, is blocked or lacks a permission.
- **Known issue (Bybit)** — a position can lose its stop-loss if price touches take-profit and turns back; see the release notes.
- **AI Analyst** (from v0.1.0-beta.21) — a read-only review of your own trade history: final result, win rate versus break-even, long/short mix, drawdown and a short AI commentary. Numbers are computed by code; it never places or changes an order. Runs on a local Ollama model or your own API key.
- **Smarter Linux installer** — downloads only the Live Translate images your hardware can run, and installs a safe container-to-Ollama bridge (`WOLFBOT_ONECLICK_PULL_ALL_TIERS=1` / `WOLFBOT_OLLAMA_BRIDGE=0` restore the old behavior).
- **Daily ROI gap fill** — days missed while the PC was off are recovered from the exchange (`WOLFBOT_ROI_GAP_FILL=0` disables).
- **Live Translate** — no more restart loop on machines without an NVIDIA GPU.
- **Account Trading settings** (from v0.1.0-beta.20) — Accounts → Details, all brokers including MT5: Model Type, Trailing and Account Profit Lock with validated, rollback-safe writes.
- **Binance Portfolio Margin stop-loss fix** — SL clamped to the symbol's minimum price (`-4502`), and API rejections are retried and alerted instead of logged as success.
- **OKX spot-gold aliasing** — `PAXGUSDT` maps to `XAU/USDT:USDT` (`OKX_SYMBOL_ALIAS_ENABLED=0` disables).
- **Gate Account Connect, OKX/Gate TP/SL hardening, correct BingX/Binance PM equity, Binance timestamp-error resilience, Bitget UTA realized PnL** (from v0.1.0-beta.18).
- **TradingView webhook automation** — send `buy`, `sell`, `close_long` and `close_short` alerts into WolfBot's normal command ledger, dispatcher, execution layer and risk controls.
- **Signed Linux installers** — Ubuntu/Debian `.deb` plus self-extracting `.run` installer.
- **Digest-pinned runtime** — engine, control-api, gateway, webui, financial-publisher, periodic-jobs, worker-supervisor, outcome worker and translator images are pinned by SHA256 digest in the signed release manifest.
- **One self-hosted platform** — Binance, Bybit, BingX, KuCoin, Bitget, OKX, Gate and MT5 support in one dashboard.
- **Simulation-first workflow** — test strategies, Smart Terminal orders and TradingView alerts before adding live keys.

Downloads:

| Platform | File | Download | SHA256 |
|---|---|---|---|
| 🐧 Linux — Debian / Ubuntu | `WolfBot-Setup-linux-amd64.deb` | **[⬇️ Download .deb](https://github.com/wolfbot-io/wolfbot-community/releases/download/v0.1.0-beta.25/WolfBot-Setup-linux-amd64.deb)** | `d026c4c1656d8b804d8ec4ffe2a0cd06f8391642df4cb088f2d81059eac5a300` |
| 🐧 Linux — any distro | `WolfBot-Setup-0.1.0-beta.25-linux-amd64.run` | **[⬇️ Download .run](https://github.com/wolfbot-io/wolfbot-community/releases/download/v0.1.0-beta.25/WolfBot-Setup-0.1.0-beta.25-linux-amd64.run)** | `372366f9ec8511885799d2d2d6ccdfb4c40b3e37a98395c1adf5b7305fe4539f` |
| 🪟 Windows 64-bit (Docker edition) | `WolfBot-Setup-0.1.0-beta.20-windows-amd64.exe` | **[⬇️ Download .exe](https://github.com/wolfbot-io/wolfbot-community/releases/download/v0.1.0-beta.20/WolfBot-Setup-0.1.0-beta.20-windows-amd64.exe)** | `dafe8822fb41fac4156b34dfde24f08709f7bb7145275e5243084201ee5ce092` |

Windows: public beta, not code-signed yet (SmartScreen will warn — compare the SHA256, then *More info → Run anyway*). Uninstall the older Windows "Native" build first.

Read the full release notes: **[v0.1.0-beta.25](https://community.wolfbot.io/releases/0.1.0-beta.25)**.

Recommended first run: install the signed package, open the local setup wizard, start with Simulation or a broker demo account, then add live trade-only API keys when you are ready.

---

## Stop Managing Markets in Separate Platforms

Trading infrastructure is fragmented.

One exchange app for crypto. Another for futures. MT5 terminal for Forex, Gold and Indices. Different dashboards for every account. Different bots for every platform. Separate risk tools scattered everywhere.

**WolfBot changes that.**

WolfBot is a **unified crypto and MT5 trading platform**: it connects your crypto exchanges (Binance, Bybit, BingX, KuCoin, Bitget) and your MT5 broker (Forex, Gold, Indices, Stocks/CFDs) into the exact same interface, the same risk engine, and the same portfolio view — no more juggling separate apps per market. **WolfBot Community is that exact same platform, free to install and run on your own Windows or Linux machine.**

```text
                  CRYPTO EXCHANGES
                        │
Binance ──── Bybit ──── BingX ──── KuCoin ──── Bitget
            │            │            │             │
            └────────────┼────────────┼─────────────┘
                         │
                         ▼
                      WOLFBOT
                 Unified Trading Platform
                         │
              ┌──────────┼──────────┐
              │          │          │
          Trading      Risk     Portfolio
          Engine      Engine    Management
              │          │          │
              └──────────┼──────────┘
                         │
                         ▼
                  ONE INTERFACE
                         ▲
                         │
            ┌────────────┼────────────┐
            │            │            │
        Forex ────  Gold ────  Indices ──── Stocks/CFDs
                         │
                    MT5 BROKERS
```

---

## The Same WolfBot — Just Running on Your Machine

WolfBot Community isn't a stripped-down trial. It's **the identical trading engine, strategies and broker support as WolfBot Cloud** — the only real difference is *where it runs*. Cloud runs it on WolfBot's managed servers; Community runs it on the computer sitting in front of you. That one difference is what makes Community more convenient and more secure for a lot of traders:

|  | |
|---|---|
| ⚡ **More convenient** | No signup, no subscription, nothing to wait on. Download, install, connect a broker, and you're trading — on hardware you already own and control, on your own schedule. |
| 🔒 **More secure** | Your API keys, trading data and strategies never leave your machine — there's no cloud database, no shared infrastructure, no third party in the loop. Combined with trade-only API keys, your funds stay on the exchange no matter what. |
| 💸 **Zero cost, forever** | The full unified platform — crypto, futures and MT5 — for $0. No per-trade fees, no subscription tiers. Your only cost is the electricity your machine already uses. |
| 🛠️ **Full control** | Your machine, your rules. Nobody can pause your trading, force an update, or discontinue a service on you. Open development on GitHub — inspect, extend, or self-host indefinitely. |

```text
WolfBot Cloud:
Your browser → WolfBot's managed server → Exchange

WolfBot Community:
Your machine → Exchange (directly — nothing in between)
```

Not sure which fits you? **[Community has the identical trading engine as Cloud](https://community.wolfbot.io/community-vs-cloud)** — the honest breakdown is a two-minute read, not a sales pitch.

### WolfBot vs a Typical Trading Bot

A typical trading bot connects to **one exchange → one API → one strategy → one market**.

WolfBot unifies **multiple exchanges + multiple brokers + crypto + MT5 markets** under one platform:

| | Typical Bot | WolfBot Community |
|---|---|---|
| **Markets** | One exchange | Crypto + Futures + MT5 |
| **Interface** | One dashboard per bot | One unified interface |
| **Risk** | Per-bot or none | Unified risk across all markets |
| **Portfolio** | Per-exchange | One portfolio — all markets |
| **Execution** | Direct to exchange | Unified execution layer |
| **Cost** | Varies (free to $$$) | Free |

---

## What's Inside

| Feature | | Feature | |
|---|---|---|---|
| 🌐 **Unified Markets** | Crypto exchanges + MT5 (Forex, Gold, Indices). One platform. | 🎯 **Smart Execution** | Unified order routing across all markets. |
| 🖥️ **One Interface** | Accounts, positions, orders — one dashboard. | 🛡️ **Unified Risk** | Position limits and drawdown guards across everything. |
| 📊 **One Portfolio** | Single portfolio view over all connected markets. | 🤖 **Automation** | Multi-strategy bots, TradingView signals, pipelines. |
| 🧪 **Simulation** | Paper-trade across markets risk-free. | 💻 **Smart Terminal** | Manual trading with risk-aware execution. |
| 🔄 **Auto Updates** | Stay current with signed channel updates. | 💾 **Backup & Restore** | Snapshot-based backup and recovery. |
| 🌍 **Live Translate** | Real-time speech &amp; text translation, 52 languages, fully local — works on any Teams/Meet/Zoom/YouTube/livestream tab. | 🧠 **MCP AI Agent** | Connect AI agents via MCP under owner-set position limits, symbol allowlists, and a full pause/audit trail. |

[Full feature breakdown →](https://community.wolfbot.io/features)

---

## MCP AI Agent

WolfBot Community speaks [MCP (Model Context Protocol)](https://modelcontextprotocol.io/), so you can connect an AI agent (Claude or another MCP-compatible client) to your own account — under limits **you** set, not the agent:

- Per-agent trading policy: allowed symbols, position-size/budget limits, allowed actions (open/add/close/partial-close/update protection).
- Owner controls: pause any agent (or all agents) instantly, revoke or rotate its credential, review its full activity/audit trail.
- Account isolation: an agent only ever sees and acts on the account it's explicitly granted — never your whole portfolio by default.

This is an advanced, opt-in capability (`WOLFBOT_MCP_ENABLED`) aimed at users comfortable wiring up their own MCP client — it is not yet a one-click "connect ChatGPT" wizard. Manage agents from **Dashboard → AI Agents**.

---

## Install in Minutes

### Windows (public beta, not yet code-signed)
```powershell
# 1. Download WolfBot-Setup-0.1.0-beta.20-windows-amd64.exe from community.wolfbot.io/download
# 2. Double-click → "More info" → "Run anyway" (SmartScreen) → Install (first run ~30–60 min, mostly downloading) → Open WolfBot
# 3. Connect a Demo account first — real market data, zero risk, no real funds
# If your PC cannot run it (e.g. virtualization off/blocked) setup installs the older "Native" edition automatically.
```

### Linux (Ubuntu/Debian)
```bash
cd ~/Downloads
sudo apt install ./WolfBot-Setup-linux-amd64.deb
wolfbot                        # opens the local setup wizard
```

> Docker is installed automatically. The setup wizard opens on `http://127.0.0.1:8080/portal/local/setup`.

**[→ Download WolfBot Community](https://community.wolfbot.io/download)** · [Windows Guide](https://community.wolfbot.io/install/windows) · [Linux Guide](https://community.wolfbot.io/install/linux)

---

## Screenshots

<p align="center">
  <img src="public/screenshots/wolfbot-community-dashboard.webp" alt="WolfBot Community dashboard overview showing connected accounts and quick links to Portfolio, Strategies, Bots and Risk Center" width="49%" />
  <img src="public/screenshots/wolfbot-community-accounts.webp" alt="WolfBot Community account status page showing PnL, fees and per-account permissions" width="49%" />
  <br/>
  <sub>Dashboard · Account Status — captured from a real self-hosted WolfBot Community instance</sub>
</p>

---

## Supported Markets

### Crypto & Futures
| Exchange | Status | Features |
|---|---|---|
| **Binance** | ✅ Stable | Spot, Futures, Demo, Terminal, Strategies |
| **Bybit** | ✅ Stable | Spot, Futures, Demo, Terminal, Strategies |
| **BingX** | ✅ Stable | Standard, Perpetual Futures, Demo, Terminal |
| **KuCoin** | ✅ Stable | Spot, Futures, Demo, Terminal, Strategies |
| **Bitget** | ✅ Stable | Spot, Futures, Demo, Terminal, Strategies |

### Traditional Markets via MT5 (Windows & Linux)
| Market | Status | Instruments |
|---|---|---|
| **Forex** | ✅ Stable | EUR/USD, GBP/USD, USD/JPY, etc. |
| **Metals** | ✅ Stable | XAU/USD Gold, XAG/USD Silver, and more |
| **Indices** | ✅ Stable | US30, NAS100, S&P 500, etc. |
| **Stocks/CFDs** | ✅ Stable | Broker-dependent |

> MT5 works on both platforms through WolfBot's built-in MT5 terminal container (browser VNC access) — no separate Windows machine needed. On Windows the terminal container installs and starts in testing; signing in with a real MT5 account has not been verified on Windows yet (the older Native fallback edition runs MT5 natively). See the [MT5 connect guide](https://community.wolfbot.io/brokers/mt5) for both paths.

---

## Security — Non-Custodial by Design

Running on your own machine isn't just more convenient, it removes an entire category of risk that cloud-hosted tools carry: there is no third-party server holding your keys, and no shared infrastructure for an attacker to target.

- 🔑 **Trade-only API keys** — withdrawal and transfer permissions disabled at the exchange level, not just a software toggle. Even a compromised key can't move funds.
- 💻 **Self-hosted** — API keys, trading data and strategies stay on your machine. No cloud database, no third party in the loop.
- ✍️ **Signed releases** — every installer is cryptographically signed. Checksums are published so you can verify before installing.
- 🧪 **Demo-friendly** — connect a broker Demo/testnet account first (real market data, virtual funds). Test strategies across every market before ever adding a Live key.
- 🔒 **Non-custodial** — WolfBot never holds your funds. Your money stays on the exchange, and you can revoke access at any time.

[Read our full security policy →](https://community.wolfbot.io/security)

---

## Community vs Cloud — Same Engine, Different Hosting

**Is Community a "limited" version of Cloud? No.** Community runs the identical trading engine, strategies and broker support as Cloud — crypto, futures and MT5, all included. The only real difference is who manages the infrastructure.

| | WolfBot Community | WolfBot Cloud |
|---|---|---|
| **Cost** | Free | Subscription |
| **Hosting** | Your machine | Managed by WolfBot.io |
| **Setup** | Install & configure | Ready in minutes |
| **Updates** | Channel-based auto-update | Automatic |
| **Support** | Community (Discussions, Telegram) | Direct support |
| **Customization** | Full access — your machine, your rules | Within platform |

| Feature | Community | Cloud |
|---|---|---|
| Crypto / Futures / MT5 Trading | ✅ | ✅ |
| Smart Terminal · Risk Controls · Simulation | ✅ | ✅ |
| Multi-Broker · TradingView Signals · Custom Strategies | ✅ | ✅ |
| Auto Updates · Backup & Restore | ✅ | ✅ |
| 24/7 Operation | ✅ (while your machine is on) | ✅ Always |
| Managed hosting, team features, direct support | ❌ | ✅ |

[Detailed comparison →](https://community.wolfbot.io/community-vs-cloud)

---

## Quick Start

1. [Download WolfBot Community](https://community.wolfbot.io/download)
2. [Install on Windows](https://community.wolfbot.io/install/windows) or [Linux](https://community.wolfbot.io/install/linux)
3. [Read Getting Started](https://community.wolfbot.io/getting-started)
4. [Start with Simulation](https://community.wolfbot.io/docs/simulation) — zero risk
5. [Connect a broker](https://community.wolfbot.io/brokers) — start with a demo account

---

## Documentation

| Category | Guides |
|---|---|
| **Getting Started** | [Overview](https://community.wolfbot.io/getting-started) · [Windows Install](https://community.wolfbot.io/install/windows) · [Linux Install](https://community.wolfbot.io/install/linux) |
| **Trading** | [Smart Terminal](https://community.wolfbot.io/docs/smart-terminal) · [Risk Controls](https://community.wolfbot.io/docs/risk-controls) · [Simulation](https://community.wolfbot.io/docs/simulation) |
| **Brokers** | [Bybit](https://community.wolfbot.io/brokers/bybit) · [Binance](https://community.wolfbot.io/brokers/binance) · [BingX](https://community.wolfbot.io/brokers/bingx) · [KuCoin](https://community.wolfbot.io/brokers/kucoin) · [Bitget](https://community.wolfbot.io/brokers/bitget) · [MT5](https://community.wolfbot.io/brokers/mt5) · [API Key Guide](https://community.wolfbot.io/brokers/api-key-guide) |
| **Platform** | [Updates](https://community.wolfbot.io/docs/updates) · [Backup & Restore](https://community.wolfbot.io/docs/backup) · [Release Channels](https://community.wolfbot.io/releases/channels) · [Troubleshooting](https://community.wolfbot.io/docs/troubleshooting) |
| **Reference** | [Community vs Cloud](https://community.wolfbot.io/community-vs-cloud) · [Self-Hosted Explained](https://community.wolfbot.io/docs/self-hosted-explained) · [Security](https://community.wolfbot.io/security) |

---

## Community

- 💬 [GitHub Discussions](https://github.com/wolfbot-io/wolfbot-community/discussions) — Q&A, ideas, strategies, show & tell
- 📣 [Telegram Group](https://t.me/wolfbot_community) — Real-time chat with other self-hosted users
- 🐛 [GitHub Issues](https://github.com/wolfbot-io/wolfbot-community/issues) — Bug reports, feature requests, broker issues
- 🗺️ [Public Roadmap](https://github.com/orgs/wolfbot-io/projects/1) — What we're building next
- 🌐 [Community Website](https://community.wolfbot.io) — Full documentation & guides
- ☁️ [WolfBot Cloud](https://wolfbot.io) — Managed WolfBot experience

---

## Official Links

| | |
|---|---|
| 🌐 **Website** | [community.wolfbot.io](https://community.wolfbot.io) |
| 📦 **Downloads** | [community.wolfbot.io/download](https://community.wolfbot.io/download) |
| 🚀 **Releases** | [GitHub Releases](https://github.com/wolfbot-io/wolfbot-community/releases) |
| 📣 **Telegram** | [t.me/wolfbot_community](https://t.me/wolfbot_community) |
| ☁️ **WolfBot Cloud** | [wolfbot.io](https://wolfbot.io) |

---

<p align="center">
  <strong>WolfBot Community</strong> — <em>One Platform. Every Market.</em><br/>
  <sub>The same WolfBot, running on your machine — free, private, and yours to control.</sub><br/>
  <sub>Built with ❤️ by <a href="https://wolfbot.io">WolfBot.io</a></sub>
</p>
