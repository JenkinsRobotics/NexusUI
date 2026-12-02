"""An app in its own window: the page from the app's server, in the system web engine (pywebview), laid out as
a desktop app is.

    run("http://127.0.0.1:8791", "My App", state_dir="~/.myapp")

What run() does, and why (each is how Jaeger Agent's desktop app does it):

- On macOS the page draws under the title bar (titlebar.py), so the app shell's header sits beside the window's
  buttons and drags the window. The address carries `titlebar=inset`; the page adds `nx-inset` to <html>.
- The page may open extra windows through `window.pywebview.api` (open_window, close_window, open_windows,
  window_startup, startup_windows): see saved_windows.py. They outlive the main window.
- `keep_running=True`: closing the main window hides it instead of quitting, for an app with a menu-bar item or
  windows on other monitors. The app then needs its own way to quit (call the returned api's quit()).
"""

from __future__ import annotations

import sys
import threading
from pathlib import Path

from .saved_windows import SavedWindows
from .titlebar import draw_under, inset


def run(address, title, *, state_dir=None, width=1440, height=960, min_size=(680, 500), background="#131416",
        extra_address=None, keep_running=False):
    """Open the main window on `address` and block until the app quits.
    extra_address: key -> the address an extra window shows (default: the main page with ?window=<key>)."""
    try:
        import webview
    except ImportError:
        sys.exit("A standalone window needs pywebview:  pip install pywebview")

    head, mark, fragment = address.partition("#")
    one = extra_address or (lambda key: f"{head}{'&' if '?' in head else '?'}window={key}")
    saved = Path(state_dir).expanduser() / "windows.json" if state_dir else None
    extras = SavedWindows(webview.create_window, one, saved)
    quitting = []

    class Api:
        def open_window(self, key, name, size):
            return extras.open(key, name, size)

        def close_window(self, key):
            return extras.close(key)

        def open_windows(self):
            return extras.open_ids()

        def window_startup(self, key, on, name, size):
            return extras.set_startup(key, bool(on), name, size)

        def startup_windows(self):
            return extras.startup_ids()

        def show_main(self):
            main.show()

        def quit(self):
            quitting.append(True)
            extras.close_all()
            main.destroy()

    api = Api()
    extras.api = api
    main = webview.create_window(title, inset(address), width=width, height=height, min_size=min_size,
                                 background_color=background, js_api=api)
    ready = []

    def shown():
        if ready:
            return
        ready.append(True)
        if sys.platform == "darwin":
            from PyObjCTools import AppHelper

            def chrome():
                try:
                    draw_under(main)
                except Exception:  # the window still works with its ordinary title bar
                    import traceback

                    traceback.print_exc()

            AppHelper.callAfter(chrome)
        threading.Thread(target=extras.restore, daemon=True, name="saved-windows").start()

    def closing():
        if keep_running and not quitting:
            main.hide()
            return False
        if not quitting:  # the main window closing ends the app: take the extra windows with it
            quitting.append(True)
            threading.Thread(target=extras.close_all, daemon=True).start()
        return True

    main.events.shown += shown
    main.events.closing += closing
    webview.start()
    return api
