# DroidStudio Android build

## What is included
- Capacitor Android wrapper (`com.droidstudio.mobile`, app label `DroidStudio`).
- GitHub Actions workflow: `.github/workflows/android-apk.yml`.
- Termux helper: `build-apk-termux.sh`.
- Mobile editor defaults to one pane; desktop keeps split view.
- Editor now uses one editable text layer to remove duplicated coloured/ghost text.
- Studio Bot no longer returns a fake offline answer. It reports a clear configuration error when the backend has no key.
- Studio Bot sends only previous turns in `history`, avoiding duplicate submission of the current prompt.

## Build APK
Push this project to a GitHub repository. Enable Actions, then run **Build DroidStudio APK** from the Actions tab (or use the Termux helper below). The APK is uploaded as the `DroidStudio-debug-apk` artifact.

Termux:
```sh
pkg install git nodejs-lts gh
gh auth login
bash build-apk-termux.sh OWNER/REPOSITORY
```

## Studio Bot backend
Studio Bot requires an internet-connected Node backend. Do not put `GEMINI_API_KEY` in the APK or any `VITE_` variable. Deploy this Express server separately and set these server environment variables:
- `GEMINI_API_KEY` (secret, backend only)
- `GEMINI_MODEL` (optional; defaults to `gemini-2.5-flash`)
- `PORT` (optional)
- `APP_ORIGIN` (optional comma-separated list of additional allowed web origins; Capacitor localhost origins are pre-allowed)

Set the GitHub Actions repository secret `VITE_API_BASE_URL` to the HTTPS base URL of the deployed backend (no trailing slash). The APK then calls `https://your-backend.example/api/gemini/chat`. The backend has a restricted CORS allow-list for Capacitor and localhost; add your hosted web origin to `APP_ORIGIN` if needed.

A backend URL and API key are not included because they must belong to and be configured by the app owner. Studio Bot cannot work live until this is configured.

## Branding note
This source archive did not contain the previously shared original logo image. `public/droidstudio-mark.svg` is a temporary custom DroidStudio mark. Replace it with the exact logo asset before release if you want that exact artwork in the launcher.
