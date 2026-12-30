# Rubik Timer

Rubik Timer is a React app built with Vite. The timer, saved sessions, and 3×3 random-state scrambles run locally without an internet connection once the dependencies are installed.

For development, run `npm run dev` and open the local or network address printed in the terminal. Port 8000 must be available; other devices on the same network can access the app if the computer’s firewall allows it. The local phone-pairing launcher is available on the computer running Vite; the LAN HTTP page itself cannot access phone cameras because browsers require a secure context. Sessions saved under the LAN address are separate from sessions saved under localhost.

To use the existing offline build, run `python -m http.server 8000 --bind 127.0.0.1` from this folder and open http://localhost:8000/dist/. Keep the local server running. If a server is already running on port 8000, use it instead of starting another.

Browser storage belongs to the origin: using `localhost:8000` preserves sessions already saved at that address. To move sessions from another address or a file URL, export a backup there and import it at localhost.

Run `npm run build` after changing the source. On a fresh machine, run `npm install` once before development or building; this initial installation requires internet access.

To inspect the timer and 3D cube in headless Chrome, run `npm run inspect`. The command starts a temporary local Vite server and saves screenshots in `artifacts/`. It requires Google Chrome to be installed. The inspection uses a separate temporary browser profile and does not access your saved sessions.

## Phone scanning

Choose **3D Cube → Scan with phone**, scan the QR code, allow camera access, and align each requested face with the grid. Hold the requested face steady; its rotation does not matter, and the scan advances automatically. If several cube arrangements fit the scans, compare the options and select the matching one. Use even lighting and avoid glare. Review the resulting colors on the phone and the computer: stable readings can still be wrong. If a sticker does not match, choose a correction color and tap it, or use the face’s Rescan button; the other faces are kept. The computer checks that the cube is physically possible when you apply it. The camera image stays on the phone; the detected colors go through the pairing service.

For fast local pairing, copy `.env.development.example` to `.env.development.local` and set the public HTTPS relay and hosted scanner URLs. Restart `npm run dev` and open `http://localhost:8000/` or `http://127.0.0.1:8000/`. The relay accepts these exact development origins and the configured production origin. The phone loads the published scanner.

To test unpublished scanner changes, stop the dev server and run `npm run dev:tunnel` on the same port. This uses a temporary Cloudflare Quick Tunnel and requires `cloudflared` on PATH. Without a development relay URL, normal dev mode also uses the tunnel. Scan the QR once and keep the phone tab open. After sending, use **Scan another cube** there or open **Scan with phone** on the desktop and return to the same phone tab. The camera waits for a tap. Open the desktop scanner to receive a pending scan. Refreshing either page keeps the pairing, but unfinished camera captures are not saved.

**Cancel scan** leaves the pairing available. **Disconnect phone** revokes the link. Anyone with the active link can use the pairing. Pairings expire after 30 minutes without a new request, join, submission or delivery. Background status checks do not renew them.

## GitHub Pages and the scanner relay

GitHub Pages hosts the app but cannot run the local companion. The `relay` directory contains an optional Cloudflare Worker with a Durable Object for temporary pairing. It is not deployed by `npm run build`. To enable phone pairing on a hosted site:

On a fresh checkout, create the ignored local settings with PowerShell. These commands preserve any existing settings.

```powershell
if (!(Test-Path relay/wrangler.toml)) { Copy-Item relay/wrangler.example.toml relay/wrangler.toml }
if (!(Test-Path .env.production.local)) { Copy-Item .env.production.example .env.production.local }
```

1. Set `ALLOWED_ORIGIN` in `relay/wrangler.toml` to the exact origin of the Pages site, such as `https://yourname.github.io` (without the repository path or a trailing slash).
2. Authenticate with Cloudflare and deploy the Worker, for example with `npx wrangler deploy --config relay/wrangler.toml`. This requires a Cloudflare account and may incur charges depending on usage and plan. Add Cloudflare rate limiting or equivalent abuse controls before public deployment: browser origin checks are not authentication.
3. Set `VITE_SCANNER_RELAY_URL` in `.env.production.local` to the deployed Worker HTTPS origin without a trailing slash. Run `npm run build`. For GitHub Actions, pass the URL as a repository variable during the build. The production file does not affect `npm run dev`.
4. Publish the contents of `dist`, including its `scanner` directory. The app creates a random, short-lived pairing link; the Worker stores only the detected colors until the session ends or expires.

Keep account-specific settings in the ignored local files. Use `npx wrangler login` for local authentication and GitHub Actions secrets for deployment credentials in CI. The browser bundle exposes the relay URL and any other referenced `VITE_` values, so never use them for credentials.

Without the production relay URL, a hosted site shows that the relay must be configured. The relay implementation is provided for deployment but is not automatically published.

Run `npm run test:live`, `npm run test:relay`, `npm run test:scan-colors`, and `npm run test:cube-state` to check the scanner and cube logic. The browser scan test uses synthetic video; it does not replace testing with a physical cube and phone.

## Cube solving

In **3D Cube**, choose **CFOP · staged** or **Quick solve · two-phase**, then select **Solve cube**. CFOP can solve through the white cross, white layer, first two layers, last-layer orientation, or the full cube. Earlier stages are included when needed; the white-layer option follows a CFOP plan and may also solve other pieces. The current cube position is used, including manual turns. Select **Stop animation** to pause playback. A separate beginner-method solver is not included.

CFOP uses the locally bundled MIT-licensed `rubiks-cube-solver` package. Solutions are checked against the cube model before playback. Run `npm run test:solver` and `npm run test:mobile-lan` for solver and LAN browser checks.
