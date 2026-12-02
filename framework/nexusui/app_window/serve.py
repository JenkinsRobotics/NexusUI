"""Serve a built page from a folder to this machine only, for an app whose whole UI is static files.
An app with a server of its own (an Engine, an agent) gives the window that server's address instead."""

import functools
import http.server
import threading


class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *_):
        pass


def serve_folder(folder):
    """Start serving `folder` on a free port of 127.0.0.1. Returns (address, stop)."""
    server = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(Quiet, directory=str(folder)))
    threading.Thread(target=server.serve_forever, daemon=True, name="app-window-pages").start()
    return f"http://127.0.0.1:{server.server_address[1]}", server.shutdown
