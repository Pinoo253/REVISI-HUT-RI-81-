"""Server lokal tanpa dependensi untuk menjalankan website HUT ke-81 RI."""
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

ROOT = Path(__file__).parent
PORT = 8000

class WebsiteHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

if __name__ == "__main__":
    print(f"Website berjalan di http://localhost:{PORT}")
    ThreadingHTTPServer(("localhost", PORT), WebsiteHandler).serve_forever()