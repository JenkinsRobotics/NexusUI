"""Extra windows of an app: each a named native window on one of the app's own pages.

    windows = SavedWindows(webview.create_window, address=lambda key: f"{base}/?window={key}", saved=state / "windows.json")
    windows.open("desk", "Desk display", 512)      # a window; open again and it comes to the front
    windows.set_startup("desk", True, "Desk display", 512)
    windows.restore()                              # at start: every startup window, where it was left

An extra window stays open when the main window is closed or hidden. One marked to open at startup is kept in a
file with its place and size, and reopens there (on the same monitor) when the app starts. One not marked is a
pop-up: it is gone when closed. From Jaeger Agent's display windows, December 2026.
"""

import json
import re
import threading
from pathlib import Path

IDS = re.compile(r"[a-z0-9]{1,24}")
MOST = 8  # a fixed limit on saved windows: raise it if an app really has more screens


def checked(key, name, size):
    if not isinstance(key, str) or not IDS.fullmatch(key):
        raise ValueError("A window is named by lowercase letters and digits")
    if not isinstance(size, (int, float)) or isinstance(size, bool):
        raise ValueError("A window's size is a number")
    title = (name if isinstance(name, str) else "").strip()[:40] or "Window"
    return key, title, max(160, min(int(size), 1600))


class SavedWindows:
    def __init__(self, create, address, saved=None, **options):
        """create: webview.create_window. address: key -> the page to show. saved: the file of startup windows.
        options go to every window (background_color, min_size). Set `api` to what a window's page may call."""
        self.create, self.address, self.api = create, address, None
        self.options = {"min_size": (160, 160), "background_color": "#000000", **options}
        self.saved = Path(saved) if saved else None
        self.windows, self.lock = {}, threading.Lock()
        self.startup = self._read()

    def _read(self):
        try:
            rows = json.loads(self.saved.read_text(encoding="utf-8"))
        except (AttributeError, OSError, ValueError):
            return {}
        kept = {}
        for key, row in rows.items() if isinstance(rows, dict) else ():
            try:
                key, name, size = checked(key, row.get("name"), row.get("size"))
            except (ValueError, AttributeError):
                continue
            place = {k: int(row[k]) for k in ("x", "y", "width", "height") if isinstance(row.get(k), (int, float))}
            kept[key] = {"name": name, "size": size, **(place if len(place) == 4 else {})}
        return dict(list(kept.items())[:MOST])

    def _write(self):
        if self.saved:
            self.saved.parent.mkdir(parents=True, exist_ok=True)
            self.saved.write_text(json.dumps(self.startup, indent=1), encoding="utf-8")

    def _remember_place(self, key, window):
        """Where a startup window is now, so it opens there next time."""
        with self.lock:
            row = self.startup.get(key)
            if not row:
                return
            try:
                place = {k: int(getattr(window, k)) for k in ("x", "y", "width", "height")}
            except (TypeError, ValueError, AttributeError):
                return
            if place["width"] < 100 or place["height"] < 100:  # a window being torn down reports nothing useful
                return
            row.update(place)
            self._write()

    def open(self, key, name, size):
        key, title, size = checked(key, name, size)
        with self.lock:
            window = self.windows.get(key)
            row = dict(self.startup.get(key) or {})
        if window:
            window.show()
            return True
        place = {k: row[k] for k in ("x", "y", "width", "height")} if "x" in row else {"width": size, "height": size + 28}
        window = self.create(title, self.address(key), js_api=self.api, **self.options, **place)
        with self.lock:
            self.windows[key] = window
        window.events.closing += lambda: self._remember_place(key, window)
        window.events.closed += lambda: self._forget(key, window)
        return True

    def _forget(self, key, window):
        with self.lock:
            if self.windows.get(key) is window:
                del self.windows[key]

    def close(self, key):
        with self.lock:
            window = self.windows.pop(key, None)
        if window:
            self._remember_place(key, window)
            window.destroy()
        return bool(window)

    def open_ids(self):
        with self.lock:
            return sorted(self.windows)

    def set_startup(self, key, on, name=None, size=512):
        """Mark a window to open when the app starts, or not. Its place is remembered from then on."""
        key, title, size = checked(key, name, size)
        with self.lock:
            if on:
                if key not in self.startup and len(self.startup) >= MOST:
                    raise ValueError(f"At most {MOST} windows open at startup")
                self.startup[key] = {**self.startup.get(key, {}), "name": title, "size": size}
            else:
                self.startup.pop(key, None)
            self._write()
            window = self.windows.get(key)
        if on and window:
            self._remember_place(key, window)
        return self.startup_ids()

    def startup_ids(self):
        with self.lock:
            return sorted(self.startup)

    def restore(self):
        """Open every startup window where it was. One that cannot open does not stop the others."""
        with self.lock:
            rows = list(self.startup.items())
        for key, row in rows:
            try:
                self.open(key, row["name"], row["size"])
            except Exception:
                import traceback

                traceback.print_exc()

    def close_all(self):
        for key in self.open_ids():
            self.close(key)
