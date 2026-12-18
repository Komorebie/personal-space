#!/bin/bash
cd "$(dirname "$0")"
PORT=8765
# If already running on PORT, just open browser
if lsof -iTCP:$PORT -sTCP:LISTEN -t >/dev/null 2>&1; then
  open "http://127.0.0.1:$PORT/"
  exit 0
fi
(sleep 1 && open "http://127.0.0.1:$PORT/") &
python3 server.py $PORT
