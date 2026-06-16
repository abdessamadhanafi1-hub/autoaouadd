import http.server
import socketserver
import os

PORT = 5000
DIRECTORY = os.path.dirname(os.path.abspath(__file__))

ALLOWED_PREFIXES = (
    os.path.join(DIRECTORY, 'pages'),
    os.path.join(DIRECTORY, 'images'),
    os.path.join(DIRECTORY, 'css'),
    os.path.join(DIRECTORY, 'js'),
    os.path.join(DIRECTORY, 'fonts'),
)

class ThreadingServer(socketserver.ThreadingMixIn, socketserver.TCPServer):
    allow_reuse_address = True
    daemon_threads = True

class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=DIRECTORY, **kwargs)

    def end_headers(self):
        self.send_header('Cache-Control', 'no-store, no-cache, must-revalidate')
        super().end_headers()

    def do_GET(self):
        path = self.path.split('?')[0].split('#')[0]
        if path == '/' or path == '':
            self.path = '/pages/index.html'
        elif path.startswith('/vehicule/') and not path.startswith('/pages/'):
            self.path = '/pages' + path
        super().do_GET()

    def translate_path(self, path):
        resolved = super().translate_path(path)
        real = os.path.realpath(resolved)
        for prefix in ALLOWED_PREFIXES:
            if real.startswith(prefix):
                return resolved
        self.send_error(404)
        return None

    def log_message(self, format, *args):
        if args and len(args) >= 2 and '404' in str(args[1]):
            print(f"404: {args[0]}")

with ThreadingServer(("0.0.0.0", PORT), Handler) as httpd:
    print(f"Auto Aouad server running on port {PORT}")
    httpd.serve_forever()
