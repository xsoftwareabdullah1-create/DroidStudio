#!/data/data/com.termux/files/usr/bin/bash
set -euo pipefail
REPO="${1:-}"
if [[ -z "$REPO" ]]; then
  echo "Usage: bash build-apk-termux.sh OWNER/REPOSITORY"
  exit 2
fi
command -v gh >/dev/null || { echo "Install GitHub CLI first: pkg install gh"; exit 1; }
gh auth status >/dev/null || { echo "Login first: gh auth login"; exit 1; }
gh workflow run android-apk.yml --repo "$REPO"
echo "Build requested. Waiting for the latest workflow run..."
RUN_ID=""
for attempt in $(seq 1 12); do
  sleep 5
  RUN_ID="$(gh run list --repo "$REPO" --workflow android-apk.yml --limit 1 --json databaseId --jq '.[0].databaseId')"
  [[ -n "$RUN_ID" && "$RUN_ID" != "null" ]] && break
done
if [[ -z "$RUN_ID" || "$RUN_ID" == "null" ]]; then
  echo "Could not find workflow run. Check: gh run list --repo $REPO"
  exit 1
fi
gh run watch "$RUN_ID" --repo "$REPO" --exit-status
mkdir -p "$HOME/DroidStudio-build"
gh run download "$RUN_ID" --repo "$REPO" --name DroidStudio-debug-apk --dir "$HOME/DroidStudio-build"
echo "APK saved in: $HOME/DroidStudio-build/app-debug.apk"
