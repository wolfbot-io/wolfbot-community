# WolfBot Community v0.1.0-beta.27 — Free Self-Hosted Trading Platform for Windows & Linux

WolfBot Community v0.1.0-beta.27 is the latest public release of the free, self-hosted WolfBot trading platform. It adds Spot bots (preview, off by default) and more indicators to the Strategy Builder, supports the new OneBullEx API keys, calculates indicators faster, and brings the Windows installer to the same version. It carries forward every change from v0.1.0-beta.26.

## ⬇️ Download v0.1.0-beta.27

| Platform | File | Size | Download |
|---|---|---|---|
| 🐧 Linux — Debian / Ubuntu (`.deb`) | `WolfBot-Setup-linux-amd64.deb` | ~87 MB | **[⬇️ Download .deb](https://github.com/wolfbot-io/wolfbot-community/releases/download/v0.1.0-beta.27/WolfBot-Setup-linux-amd64.deb)** |
| 🐧 Linux — any distro (`.run`, self-extracting) | `WolfBot-Setup-0.1.0-beta.27-linux-amd64.run` | ~114 MB | **[⬇️ Download .run](https://github.com/wolfbot-io/wolfbot-community/releases/download/v0.1.0-beta.27/WolfBot-Setup-0.1.0-beta.27-linux-amd64.run)** |
| 🪟 Windows — 64-bit installer (`.exe`, Docker edition; not yet tested on Windows; not code-signed — SmartScreen will warn) | `WolfBot-Setup-0.1.0-beta.27-windows-amd64.exe` | ~87 MB | **[⬇️ Download .exe](https://github.com/wolfbot-io/wolfbot-community/releases/download/v0.1.0-beta.27/WolfBot-Setup-0.1.0-beta.27-windows-amd64.exe)** |

Not sure which Linux file to pick? Use `.deb` on Ubuntu/Debian for a normal `apt`-managed install, or `.run` on any other Linux distro. SHA256 checksums are in the [Verify before installing](#verify-before-installing) section below and in the `SHA256SUMS` asset attached to this release.

## What's new since v0.1.0-beta.26

### Spot bots in the Strategy Builder (preview, off by default)

- A Builder bot can now trade **Spot** on Binance, Bybit, OKX, BingX, KuCoin (Classic) and Bitget (Unified Account), with take-profit/stop-loss, optional repeat buys (DCA) and a Spot daily report kept separate from futures.
- It is **off by default**. To try it, set `WOLFBOT_BUILDER_SPOT_AUTO_TRADE=1` in `/var/lib/wolfbot/config/wolfbot.env` and restart WolfBot (`sudo systemctl restart wolfbot`).
- **Testing is limited:** real orders have been placed only on a Bybit demo account and in small size on a real OKX account. No Spot order has been sent on Binance, BingX, KuCoin or Bitget, and a take-profit or stop-loss actually filling has not been observed. Start with a demo account or very small amounts.
- Bitget copy-trading API keys cannot trade Spot. Gate, KuCoin Unified, Bitget Classic and Binance Portfolio Margin are not supported for Spot.
- On shared-wallet accounts, Spot is capped (20% of account value by default) and WolfBot does not buy while USDT is borrowed.

### More indicators

- The Strategy Builder adds **MACD, Bollinger Bands, ADX, Stochastic, Volume, Volume SMA** and comparison with the closing price.

### Exchanges

- **OneBullEx** (experimental) accepts the exchange's new ED25519 API keys.
- **OKX**: WolfBot no longer warns that a take-profit is missing while the take-profit limit order is waiting to fill. OKX orders now carry WolfBot's broker tag (turn off with `WOLFBOT_OKX_BROKER_ENABLED=0`).

### Speed

- Indicator calculation is faster (about 2.5 times per symbol in our measurement on a desktop PC). Results are unchanged.

### Windows

- The Windows installer is now the same version as Linux. **This Windows build has not been tested on a Windows PC yet** and is not code-signed. The last tested Windows installer is [v0.1.0-beta.20](https://github.com/wolfbot-io/wolfbot-community/releases/download/v0.1.0-beta.20/WolfBot-Setup-0.1.0-beta.20-windows-amd64.exe).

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

Use v0.1.0-beta.27 if you want to:

- try Spot bots on a demo account or with small amounts;
- use more indicators in the Strategy Builder;
- use OneBullEx with its new API key type.

Already running v0.1.0-beta.26 or earlier on Linux? Install the new `.deb` or `.run` over your existing install — no need to uninstall first, and your data/config stay in place. On Windows, upgrading from v0.1.0-beta.20 with this installer has not been tested: back up your data first, or stay on beta.20 if you rely on it.

## Install

Ubuntu/Debian:

```bash
sudo apt install ./WolfBot-Setup-linux-amd64.deb
```

Self-extracting installer:

```bash
chmod +x WolfBot-Setup-0.1.0-beta.27-linux-amd64.run
sudo WOLFBOT_ONECLICK_CONFIRM=INSTALL ./WolfBot-Setup-0.1.0-beta.27-linux-amd64.run
```

After install, open:

```text
http://127.0.0.1:8080/portal/local/setup
```

## Verify before installing

```bash
sha256sum WolfBot-Setup-linux-amd64.deb
sha256sum WolfBot-Setup-0.1.0-beta.27-linux-amd64.run
```

| File | SHA256 |
|---|---|
| `WolfBot-Setup-linux-amd64.deb` | `2ebc3601fff29afa205a5197f0937fd600305ec55112d2a8471d66adfdb07b4d` |
| `WolfBot-Setup-0.1.0-beta.27-linux-amd64.run` | `43301f34d43695dc0f3f594c8af19662e4625d8367239cdbb2e45ccee4223828` |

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

This release updates both the signed Linux installers and the Windows installer. The Windows installer (Docker edition, public beta) is not code-signed and has not been tested on Windows yet.
