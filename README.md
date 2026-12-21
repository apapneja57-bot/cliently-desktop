# Cliently for Mac and Windows

Builds real installers: **Cliently-Setup.exe** and **Cliently.dmg**.

- `web/` — the Cliently app packed inside (works offline on the demo server)
- `app-config.json` — set `appUrl` to the live app (e.g. `https://cliently.in/app/`) and the desktop app opens it, so every update reaches laptops by itself
- Build: push a tag like `v1.0.0` → GitHub Actions builds both installers and attaches them to a Release.
  Website links: `https://github.com/<you>/<repo>/releases/latest/download/Cliently-Setup.exe` and `.../Cliently.dmg`

Without paid signing, the first open shows a warning once (Windows: More info → Run anyway; Mac: Privacy & Security → Open Anyway).
To remove it later: Apple Developer Program + notarization, and Microsoft Trusted Signing for Windows.
