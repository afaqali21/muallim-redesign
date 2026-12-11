#!/usr/bin/env bash
# Builds and restarts the site on the Plesk server after each Git pull.
#
# In Plesk → Git → Repository settings → "Enable additional deployment actions":
#     bash scripts/plesk-deploy.sh
#
# Node.js settings for the domain:
#     Application Root:          the Git deployment folder (e.g. /muallim-git)
#     Document Root:             <that folder>/public
#     Application Startup File:  server.js  (it starts .next/standalone/server.js)
set -euo pipefail
cd "$(dirname "$0")/.."

# Plesk installs Node.js under /opt/plesk/node/<version>/bin, which is not always on PATH.
if ! command -v npm >/dev/null 2>&1; then
  for v in 24 22 20; do
    if [ -x "/opt/plesk/node/$v/bin/npm" ]; then
      export PATH="/opt/plesk/node/$v/bin:$PATH"
      break
    fi
  done
fi
if ! command -v npm >/dev/null 2>&1; then
  echo "npm not found. Turn on Node.js for this domain, and set SSH access to /bin/bash (not chrooted)." >&2
  exit 1
fi
echo "Using Node $(node -v), npm $(npm -v)"

# Dev dependencies (Tailwind, TypeScript) are needed for the build.
npm ci --include=dev --no-audit --no-fund
npm run build

# The standalone server serves these from its own folder.
cp -r public .next/standalone/
mkdir -p .next/standalone/.next
cp -r .next/static .next/standalone/.next/

# Tell Passenger (Plesk's Node.js runner) to restart the app.
mkdir -p tmp
touch tmp/restart.txt
echo "Deploy finished at $(date)"
