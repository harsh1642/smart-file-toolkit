#!/bin/sh
ROOT="$(CDPATH= cd -- "$(dirname -- "$0")/.." && pwd)"
LOCAL_NODE="$ROOT/.runtime/node-v24.11.1-darwin-arm64/bin"
if [ -x "$LOCAL_NODE/node" ]; then PATH="$LOCAL_NODE:$PATH"; fi
export PATH
if ! command -v node >/dev/null 2>&1 || ! command -v npm >/dev/null 2>&1; then
  echo "Node.js 20+ and npm are required. Install Node.js, then run npm install." >&2
  exit 1
fi
cd "$ROOT"
npm run build
