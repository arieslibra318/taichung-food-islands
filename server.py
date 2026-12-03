import json
import os
from functools import partial
from http import HTTPStatus
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent
AUDIO_DIR = BASE_DIR / "assets" / "audio"


def find_bgm_url() -> str | None:
    for ext in (".mp3", ".wav", ".ogg"):
        candidate = AUDIO_DIR / f"bgm_taichung_food{ext}"
        if candidate.exists() and candidate.stat().st_size > 0:
            return f"./assets/audio/bgm_taichung_food{ext}"
    return None


class TaichungServerHandler(SimpleHTTPRequestHandler):
    extensions_map = {
        **SimpleHTTPRequestHandler.extensions_map,
        ".js": "application/javascript; charset=utf-8",
        ".mjs": "application/javascript; charset=utf-8",
        ".css": "text/css; charset=utf-8",
        ".glb": "model/gltf-binary",
        ".mp3": "audio/mpeg",
        ".wav": "audio/wav",
        ".ogg": "audio/ogg",
    }

    def log_message(self, format, *args):
        # Keep daemon stdout clean
        pass

    def send_json(self, code: int, payload: dict):
        body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        clean_path = self.path.split("?", 1)[0]
        if clean_path in ("/.env", "/scripts", "/server.py") or clean_path.startswith("/scripts/"):
            self.send_error(HTTPStatus.FORBIDDEN, "Forbidden")
            return

        if clean_path == "/api/audio-status":
            bgm_url = find_bgm_url()
            self.send_json(200, {"hasBgm": bgm_url is not None, "bgmUrl": bgm_url})
            return

        super().do_GET()


class DedicatedHTTPServer(ThreadingHTTPServer):
    allow_reuse_address = False


def main():
    port = int(os.environ.get("PORT", "8769"))
    handler = partial(TaichungServerHandler, directory=str(BASE_DIR))
    server = DedicatedHTTPServer(("127.0.0.1", port), handler)
    print(f"Taichung Flavor Islands server running on http://localhost:{port}/", flush=True)
    server.serve_forever()


if __name__ == "__main__":
    main()
