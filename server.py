#!/usr/bin/env python3
"""
个人网站本地服务（支持静态文件访问 + 刷题进度自动保存到本地 JSON 文件）
运行方式：python3 server.py [端口号，默认 8765]
进度文件：user-data/progress.json
"""

import json
import os
import sys
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlparse

ROOT_DIR = Path(__file__).resolve().parent
DATA_DIR = ROOT_DIR / "user-data"
PROGRESS_FILE = DATA_DIR / "progress.json"


class PersonalSiteHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT_DIR), **kwargs)

    def log_message(self, format, *args):
        try:
            super().log_message(format, *args)
        except OSError:
            pass

    def end_headers(self):
        # Avoid stale cached JS/CSS during local iteration
        self.send_header("Cache-Control", "no-cache")
        super().end_headers()

    def _send_json(self, status_code: int, payload: dict):
        body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(status_code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        parsed = urlparse(self.path)
        if parsed.path == "/api/progress":
            if PROGRESS_FILE.exists():
                try:
                    data = json.loads(PROGRESS_FILE.read_text(encoding="utf-8"))
                    self._send_json(200, {"ok": True, "exists": True, "data": data})
                except Exception as exc:
                    self._send_json(500, {"ok": False, "error": str(exc)})
            else:
                self._send_json(200, {"ok": True, "exists": False, "data": None})
            return
        super().do_GET()

    def do_POST(self):
        parsed = urlparse(self.path)
        if parsed.path == "/api/progress":
            try:
                length = int(self.headers.get("Content-Length", "0"))
                if length <= 0 or length > 5 * 1024 * 1024:
                    self._send_json(400, {"ok": False, "error": "Invalid payload size"})
                    return
                raw = self.rfile.read(length).decode("utf-8")
                data = json.loads(raw)
                if not isinstance(data, dict):
                    self._send_json(400, {"ok": False, "error": "Payload must be a JSON object"})
                    return
                DATA_DIR.mkdir(parents=True, exist_ok=True)
                tmp_file = DATA_DIR / "progress.json.tmp"
                tmp_file.write_text(
                    json.dumps(data, ensure_ascii=False, indent=2),
                    encoding="utf-8",
                )
                os.replace(tmp_file, PROGRESS_FILE)
                self._send_json(200, {"ok": True, "path": "user-data/progress.json"})
            except Exception as exc:
                self._send_json(500, {"ok": False, "error": str(exc)})
            return
        self._send_json(404, {"ok": False, "error": "Not found"})


def main():
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 8765
    host = "127.0.0.1"
    server = ThreadingHTTPServer((host, port), PersonalSiteHandler)
    print(f"Personal Site running at http://{host}:{port}/")
    print(f"Progress auto-saved to: {PROGRESS_FILE}")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nServer stopped.")
    finally:
        server.server_close()


if __name__ == "__main__":
    main()
