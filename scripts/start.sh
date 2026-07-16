#!/usr/bin/env bash
# Cross-platform ManuBTI static server starter.
# Detects a free port starting at 8765, starts npx http-server in the background,
# verifies the demo serves, and opens the URL in the user's default browser.
#
# Usage:  ./scripts/start.sh [PORT_START]
# Example: ./scripts/start.sh 8765
#
# Exit code: 0 on success, 1 on failure. Prints the URL on stdout.

set -euo pipefail

PORT_START="${1:-8765}"
PORT_MAX=$((PORT_START + 5))

# Resolve the manubti/ directory from this script's location
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
SKILL_DIR="$(cd "${SCRIPT_DIR}/.." && pwd)"

find_free_port() {
  # Pick the best port-check tool available on this host.
  local method=""
  if command -v ss >/dev/null 2>&1; then
    method="ss"
  elif command -v python3 >/dev/null 2>&1; then
    method="python3"
  elif command -v python >/dev/null 2>&1; then
    method="python"
  else
    echo "[manubti] Neither ss nor python3/python is available — cannot probe ports. Falling back to $PORT_START." >&2
    echo "$PORT_START"
    return 0
  fi

  local p=$PORT_START
  while [ "$p" -lt "$PORT_MAX" ]; do
    case "$method" in
      ss)
        if ! ss -ltn 2>/dev/null | grep -q ":$p "; then
          echo "$p"
          return 0
        fi
        ;;
      python3|python)
        if "$method" -c "import socket; s=socket.socket(); s.bind(('localhost', $p)); s.close()" 2>/dev/null; then
          echo "$p"
          return 0
        fi
        ;;
    esac
    p=$((p + 1))
  done

  echo "[manubti] No free port in $PORT_START..$((PORT_MAX - 1)) (method=$method)" >&2
  return 1
}

if ! PORT=$(find_free_port); then
  echo "[manubti] No free port in $PORT_START..$((PORT_MAX - 1))" >&2
  exit 1
fi

echo "[manubti] Using port $PORT, skill dir $SKILL_DIR" >&2

cd "$SKILL_DIR"
# Start http-server in background, detached
npx --yes http-server -p "$PORT" -c-1 . > "/tmp/manubti-$PORT.log" 2>&1 &
SERVER_PID=$!
echo "[manubti] Started server, PID=$SERVER_PID" >&2
echo "$SERVER_PID" > "/tmp/manubti-$PORT.pid"

# Wait for the server to come up
for i in 1 2 3 4 5 6 7 8 9 10; do
  sleep 1
  if curl -fsS "http://localhost:$PORT/" 2>/dev/null | grep -Fq "bttiTitle"; then
    break
  fi
done

# Final sanity
if ! curl -fsS "http://localhost:$PORT/" 2>/dev/null | grep -Fq "bttiTitle"; then
  echo "[manubti] Server did not respond in time. Check /tmp/manubti-$PORT.log" >&2
  kill "$SERVER_PID" 2>/dev/null || true
  rm -f "/tmp/manubti-$PORT.pid"
  exit 1
fi

URL="http://localhost:$PORT/"
echo "$URL"

# Open in default browser (cross-platform)
if command -v xdg-open >/dev/null 2>&1; then
  xdg-open "$URL" >/dev/null 2>&1 || true
elif command -v open    >/dev/null 2>&1; then
  open    "$URL" >/dev/null 2>&1 || true
elif command -v start   >/dev/null 2>&1; then
  start   "$URL" >/dev/null 2>&1 || true
fi

exit 0
