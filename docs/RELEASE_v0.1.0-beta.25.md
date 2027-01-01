# WolfBot Community v0.1.0-beta.25 — Free Self-Hosted Trading Platform for Windows & Linux

WolfBot Community v0.1.0-beta.25 is the latest public release of the free, self-hosted WolfBot trading platform. It **records trades that close on the exchange itself** even when Trailing is off, **starts reliably after a reboot**, makes **MT5 setup dependable**, **explains why a Strategy Builder bot did or did not enter**, corrects **account connection for KuCoin and BingX**, and sends a **clear Telegram alert when a Bybit API key stops working**. It includes everything prepared as v0.1.0-beta.22, beta.23 and beta.24 (internal builds that were never published) and carries forward every change from v0.1.0-beta.21.

## ⬇️ Download v0.1.0-beta.25

| Platform | File | Size | Download |
|---|---|---|---|
| 🐧 Linux — Debian / Ubuntu (`.deb`) | `WolfBot-Setup-linux-amd64.deb` | ~87 MB | **[⬇️ Download .deb](https://github.com/wolfbot-io/wolfbot-community/releases/download/v0.1.0-beta.25/WolfBot-Setup-linux-amd64.deb)** |
| 🐧 Linux — any distro (`.run`, self-extracting) | `WolfBot-Setup-0.1.0-beta.25-linux-amd64.run` | ~114 MB | **[⬇️ Download .run](https://github.com/wolfbot-io/wolfbot-community/releases/download/v0.1.0-beta.25/WolfBot-Setup-0.1.0-beta.25-linux-amd64.run)** |
| 🪟 Windows — 64-bit installer (`.exe`, Docker edition; unchanged from v0.1.0-beta.20; not code-signed — SmartScreen will warn) | `WolfBot-Setup-0.1.0-beta.20-windows-amd64.exe` | ~87 MB | **[⬇️ Download .exe](https://github.com/wolfbot-io/wolfbot-community/releases/download/v0.1.0-beta.25/WolfBot-Setup-0.1.0-beta.20-windows-amd64.exe)** |

Not sure which Linux file to pick? Use `.deb` on Ubuntu/Debian for a normal `apt`-managed install, or `.run` on any other Linux distro. SHA256 checksums are in the [Verify before installing](#verify-before-installing) section below and in the `SHA256SUMS` asset attached to this release.

## What's new since v0.1.0-beta.21

### Trades closed on the exchange are now recorded

When a position was closed outside WolfBot (by hand on the exchange, or by the exchange itself) and the account had Trailing turned off, WolfBot did not notice and the trade was missing or wrong in your history. The live engine now detects it on every broker and records it as `EXCHANGE SYNC CLOSE`.

- It only acts after the exchange confirms **twice** that the position is gone. If the exchange does not answer, WolfBot treats the position as *unknown*, never as closed. Binance, BingX and MT5 quantity checks were corrected to follow the same rule.
- It only writes to your local history. It never sends an order.
- The recorded price is the market price when WolfBot noticed the close, so the profit of these trades is an **estimate**, not the exact fill. If WolfBot still lists a position that you closed on the exchange before updating, it is recorded after the update at the market price of that moment. Other trades missed earlier are not added.
- Turn it off with `WOLFBOT_EXTERNAL_CLOSE_SYNC=0`.

### Starts reliably after a reboot (Linux)

After a reboot, WolfBot could fail to start if Wi-Fi or DNS was not ready yet, because it contacted the image registry even though every image was already on disk. It now downloads only images that are missing, retries while the network comes up, leaves existing containers untouched if a download fails, and the system service retries on failure.

### MT5 setup you can rely on

The installer now downloads the MT5 terminal and bridge that match the release and checks that they are usable. Previously a failed download was reported as success and every later MT5 connection failed with a generic error. If the images are missing, connecting an MT5 account now tries to fetch them again and shows a clear message if that is not possible. Set `WOLFBOT_MT5_REQUIRED=1` to make the installation stop when MT5 is not ready, or `WOLFBOT_INSTALL_MT5=0` to skip that download.

### Strategy Builder bots explain themselves

- The bot page shows the **latest check for each symbol**: when it ran, each rule with its actual value, and why the bot did or did not enter.
- You choose a Demo or Live account directly. Live asks for an explicit confirmation that real orders will be placed.
- New strategies size positions from the **capital allocated to the bot**, and the cooldown between entries now survives a restart. Existing strategies keep their previous sizing.

### Exchange accounts

- **KuCoin**: connecting now tells Classic and Unified accounts apart. Classic accounts could be saved as Unified and then fail to trade; if that happened to you, re-verify or reconnect the account once.
- **BingX**: withdrawal and transfer rights are read from the key's actual permissions. A key with an IP allowlist is no longer mistaken for one that can withdraw. Equity with pledged collateral is no longer counted twice, and late order updates no longer bring finished orders back.
- **Bitget**: copy-trading lead accounts on a Unified Account are detected and supported, including daily ROI. Set `BITGET_COPY_LEADER_AUTODETECT=0` to disable detection.
- **OneBullEx (experimental)**: new connection option. It has been tested against the exchange's public data and with automated tests only, **not yet with a real trading account**, so do not rely on it with real funds.

### Clearer Telegram alerts

- **Bybit**: one clear message when an API key has expired, is invalid, is blocked by its IP allowlist or lacks a permission, at most once every six hours per account. It follows your dashboard language (English or Vietnamese). Disable with `WOLFBOT_CREDENTIAL_ALERT_ENABLED=0`.
- Repeated "failed to close position" alerts are limited, and short-lived unknown states no longer trigger one.

## Known issue: Bybit take-profit and stop-loss

On Bybit, take-profit is placed as a limit order slightly beyond its trigger price. If the price touches the trigger and turns back before the limit order fills, Bybit cancels the paired stop-loss, and the position can stay open **without a stop-loss**. This also affects earlier releases and is not fixed in v0.1.0-beta.25. If you trade on Bybit, check open positions whose price has recently reached the take-profit level, and set a stop-loss on the exchange if it is missing.

## Highlights carried over from previous releases

### TradingView webhook automation

TradingView alerts flow through the real WolfBot command pipeline.

| TradingView payload action | WolfBot behavior |
|---|---|
| `buy` | queue/open long |
| `sell` | queue/open short |
| `close_long` | close an existing long side |
| `close_short` | close an existing short side |

The webhook route validates the source secret, deduplicates repeated signals, writes an internal command, and then lets the normal dispatcher, execution layer and risk controls handle the action. TradingView does not receive exchange API keys and does not talk to exchanges directly.

### One platform for crypto, futures and MT5

- Binance
- Bybit
- BingX
- KuCoin
- Bitget
- OKX
- Gate (Account Connect)
- MT5 brokers for Forex, Gold, Indices and broker-dependent CFDs

Use Simulation or broker demo accounts first. Move to live accounts only after verifying your setup and risk controls.

### Digest-pinned, signed runtime images

The release manifest pins the runtime by immutable container image digests, including the translator tiers that power Live Translate. The installer pulls the exact image set signed for this release, not a mutable tag that can drift later.

## Who should use this release

Use v0.1.0-beta.25 if you want to:

- run a free self-hosted trading platform on Ubuntu, Debian, a Linux VPS or Windows (Docker edition);
- keep a complete trade history even when you close positions on the exchange yourself;
- see why an automated bot did or did not enter a trade;
- get a plain-language, read-only review of your own trade history with the AI Analyst;
- install on a laptop without an NVIDIA GPU without downloading the multi-GB GPU translator image;
- keep the daily ROI curve complete even when the PC is sometimes switched off;
- set Model Type, Trailing and Account Profit Lock per account from the dashboard;
- connect crypto/futures accounts and MT5 from one dashboard.

Already running v0.1.0-beta.21 or earlier on Linux? Install the new `.deb` or `.run` over your existing install — no need to uninstall first, and your data/config stay in place. The Windows installer still installs v0.1.0-beta.20, so the changes in this release are not in the Windows version yet; it cannot run next to the older Windows "Native" build (v0.1.0-beta.15), so uninstall that one first.

## Install

Ubuntu/Debian:

```bash
sudo apt install ./WolfBot-Setup-linux-amd64.deb
```

Self-extracting installer:

```bash
chmod +x WolfBot-Setup-0.1.0-beta.25-linux-amd64.run
sudo WOLFBOT_ONECLICK_CONFIRM=INSTALL ./WolfBot-Setup-0.1.0-beta.25-linux-amd64.run
```

After install, open:

```text
http://127.0.0.1:8080/portal/local/setup
```

## Verify before installing

```bash
sha256sum WolfBot-Setup-linux-amd64.deb
sha256sum WolfBot-Setup-0.1.0-beta.25-linux-amd64.run
```

| File | SHA256 |
|---|---|
| `WolfBot-Setup-linux-amd64.deb` | `d026c4c1656d8b804d8ec4ffe2a0cd06f8391642df4cb088f2d81059eac5a300` |
| `WolfBot-Setup-0.1.0-beta.25-linux-amd64.run` | `372366f9ec8511885799d2d2d6ccdfb4c40b3e37a98395c1adf5b7305fe4539f` |

Compare the values with the checksums above or the `SHA256SUMS` file attached to the GitHub release.

Read more: [How to verify a downloaded trading bot](https://community.wolfbot.io/docs/how-to-verify-a-downloaded-trading-bot).

## Validation summary

Verified directly against the release artifacts:

| Gate | Result |
|---|---|
| Signed release manifest | verified against the WolfBot release Ed25519 public key |
| Engine + translator container images | verified with `cosign verify` against the WolfBot release public key |
| `.deb` / `.run` checksums | match the published `checksums.json` / `SHA256SUMS` byte-for-byte |

## Security model

WolfBot Community is designed to be self-hosted and non-custodial:

- your API keys stay on your machine;
- use trade-only API keys;
- withdrawal and transfer permissions should remain disabled;
- installers publish SHA256 checksums;
- runtime images are digest-pinned and cryptographically signed;
- TradingView alerts use a WolfBot source secret and never contain broker credentials;
- Live Translate runs entirely locally — no audio or text leaves your machine.

## Recommended first-run path

- Install the signed Linux `.deb` or `.run` package from this release.
- Open the local setup wizard at `http://127.0.0.1:8080/portal/local/setup`.
- Start with Simulation or a broker demo account to learn the workflow.
- Use trade-only API keys for live exchanges and keep withdrawal permissions disabled.
- Verify checksums before installing and keep the signed release files for auditability.

## Learn more

- Website: https://community.wolfbot.io
- Documentation: https://community.wolfbot.io/docs
- Discussions: https://github.com/wolfbot-io/wolfbot-community/discussions
- Telegram: https://t.me/wolfbot_community
- Issues: https://github.com/wolfbot-io/wolfbot-community/issues

This release updates the signed Linux installers only. The Windows installer is still v0.1.0-beta.20 (Docker edition, public beta, not code-signed yet), so the changes above are not in the Windows version yet.
