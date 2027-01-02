# WolfBot Community v0.1.0-beta.26 — Free Self-Hosted Trading Platform for Windows & Linux

WolfBot Community v0.1.0-beta.26 is the latest public release of the free, self-hosted WolfBot trading platform. It fixes MT5 connection with current MetaTrader builds, stops duplicate entries when the exchange does not answer, adds a backup stop-loss on Bybit and Bitget, and records trades closed by the account protections. It carries forward every change from v0.1.0-beta.25.

## ⬇️ Download v0.1.0-beta.26

| Platform | File | Size | Download |
|---|---|---|---|
| 🐧 Linux — Debian / Ubuntu (`.deb`) | `WolfBot-Setup-linux-amd64.deb` | ~87 MB | **[⬇️ Download .deb](https://github.com/wolfbot-io/wolfbot-community/releases/download/v0.1.0-beta.26/WolfBot-Setup-linux-amd64.deb)** |
| 🐧 Linux — any distro (`.run`, self-extracting) | `WolfBot-Setup-0.1.0-beta.26-linux-amd64.run` | ~114 MB | **[⬇️ Download .run](https://github.com/wolfbot-io/wolfbot-community/releases/download/v0.1.0-beta.26/WolfBot-Setup-0.1.0-beta.26-linux-amd64.run)** |
| 🪟 Windows — 64-bit installer (`.exe`, Docker edition; unchanged from v0.1.0-beta.20; not code-signed — SmartScreen will warn) | `WolfBot-Setup-0.1.0-beta.20-windows-amd64.exe` | ~87 MB | **[⬇️ Download .exe](https://github.com/wolfbot-io/wolfbot-community/releases/download/v0.1.0-beta.26/WolfBot-Setup-0.1.0-beta.20-windows-amd64.exe)** |

Not sure which Linux file to pick? Use `.deb` on Ubuntu/Debian for a normal `apt`-managed install, or `.run` on any other Linux distro. SHA256 checksums are in the [Verify before installing](#verify-before-installing) section below and in the `SHA256SUMS` asset attached to this release.

## What's new since v0.1.0-beta.25

### MT5 connects again

MetaTrader 5 updates itself, and current builds no longer run on the terminal image shipped with earlier releases (Wine 10): the terminal stops at a dialog and WolfBot gets no data. This release ships a new terminal image (Wine 11.10).

- **An MT5 account connected before this update keeps its old terminal.** If it shows no data, remove the account and connect it again; WolfBot then installs the new terminal (this takes several minutes).
- To place MT5 orders, check that the **Algo Trading** button in the terminal is on (open it from Accounts through VNC).
- If an MT5 limit order fills only partly, the rest is cancelled and sent as a market order.

### Safer entries and exits

- If the exchange does not answer when WolfBot reads the position size after an order, WolfBot now treats the size as **unknown**: it stops sending further entry orders instead of assuming nothing was filled, and warns you on Telegram. Turn off with `WOLFBOT_STRICT_ENTRY_QTY=0`.
- **Bitget** take-profit and stop-loss are now **limit** orders by default, like Binance and BingX. Set `WOLFBOT_BITGET_TPSL_LIMIT=0` for market orders.
- **Bybit** and **Bitget Unified Account** positions get an additional **market stop-loss** slightly beyond the main stop (0.3% by default, `WOLFBOT_TP_SL_BACKUP_SL_PCT`). You will see one more conditional order on the exchange. Turn off with `BYBIT_TP_SL_BACKUP_SL_ENABLED=0` / `BITGET_TP_SL_BACKUP_SL_ENABLED=0`.

### Trade history

- Positions closed by **Account Profit Lock** or **Portfolio Loss Protection** are now recorded in your trade history.
- With Trailing off, old trailing data no longer overrides the take-profit used to record a closed trade.

### Speed

- **Binance Portfolio Margin** reuses its network connection, which makes entries noticeably faster.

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

Use v0.1.0-beta.26 if you want to:

- use MT5 with current MetaTrader builds;
- trade on Bybit or Bitget with a backup stop-loss in place;
- keep a complete trade history when you use Account Profit Lock or Portfolio Loss Protection.

Already running v0.1.0-beta.25 or earlier on Linux? Install the new `.deb` or `.run` over your existing install — no need to uninstall first, and your data/config stay in place. The Windows installer still installs v0.1.0-beta.20, so the changes in this release are not in the Windows version yet; it cannot run next to the older Windows "Native" build (v0.1.0-beta.15), so uninstall that one first.

## Install

Ubuntu/Debian:

```bash
sudo apt install ./WolfBot-Setup-linux-amd64.deb
```

Self-extracting installer:

```bash
chmod +x WolfBot-Setup-0.1.0-beta.26-linux-amd64.run
sudo WOLFBOT_ONECLICK_CONFIRM=INSTALL ./WolfBot-Setup-0.1.0-beta.26-linux-amd64.run
```

After install, open:

```text
http://127.0.0.1:8080/portal/local/setup
```

## Verify before installing

```bash
sha256sum WolfBot-Setup-linux-amd64.deb
sha256sum WolfBot-Setup-0.1.0-beta.26-linux-amd64.run
```

| File | SHA256 |
|---|---|
| `WolfBot-Setup-linux-amd64.deb` | `72af4c1b90693c2e8dff6ca7db6324dec80da216faded85fce376a516aacf638` |
| `WolfBot-Setup-0.1.0-beta.26-linux-amd64.run` | `97018a6e8035b50e7493b2d1f0007e942aea8fb51d7d6a12b5743196595c39e9` |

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
