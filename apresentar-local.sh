#!/usr/bin/env bash
set -euo pipefail
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PORT="${1:-8765}"
if ! command -v python3 >/dev/null 2>&1; then
  echo "Python 3 é necessário para executar a demonstração local." >&2
  exit 1
fi
echo "Apresentação: http://127.0.0.1:${PORT}/sistema-editorial.html"
echo "Editor:       http://127.0.0.1:${PORT}/publicacoes.html"
echo "Portal:       http://127.0.0.1:${PORT}/index.html"
echo "Atalhos:      http://127.0.0.1:${PORT}/atalhos.html"
echo "Use Ctrl+C para encerrar."
cd "${ROOT}/prototypes/portal"
exec python3 -m http.server "${PORT}" --bind 127.0.0.1
