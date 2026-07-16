#!/usr/bin/env bash
# Cross-platform ManuBTI static server stopper.
# Usage:  ./scripts/stop.sh [PORT]
# If PORT is omitted, scans /tmp/manubti-*.pid files (left by start.sh)
# and stops them all. The corresponding .cmd leaves no marker file; on
# Windows you can also pass the port manually.

set -euo pipefail

stop_pid() {
  local pid="$1"
  if kill -0 "$pid" 2>/dev/null; then
    kill "$pid" 2>/dev/null || true
    echo "[manubti] Stopped PID $pid" >&2
  fi
}

if [ -n "${1:-}" ]; then
  PORT="$1"
  if [ -f "/tmp/manubti-$PORT.pid" ]; then
    PID=$(cat "/tmp/manubti-$PORT.pid")
    stop_pid "$PID"
    rm -f "/tmp/manubti-$PORT.pid"
  fi
  # Best-effort: also kill anything on the port
  if command -v fuser >/dev/null 2>&1; then
    fuser -k "${PORT}/tcp" 2>/dev/null || true
  fi
else
  for pidfile in /tmp/manubti-*.pid; do
    [ -f "$pidfile" ] || continue
    PID=$(cat "$pidfile")
    stop_pid "$PID"
    rm -f "$pidfile"
  done
fi
