# NexusUI app window

How a NexusUI app runs as an application of its own instead of a page in a browser, as Jaeger Agent's desktop app
does (December 2026). The page is the same one a browser would show; this package gives it a window, a place in
the Dock and windows that stay where they are put.

```sh
python -m nexusui.app_window          # the app kit's demo, in its own window
```

## The method

1. **A server on this machine only.** The app's Python process serves its page on `127.0.0.1`. An app with its own
   server (an Engine, an agent) uses that; an app that is only built files uses `serve_folder(folder)`.
2. **A native window on that address** (`run(address, title, state_dir=…)`), in the system's web engine through
   pywebview: WebKit on macOS and Linux, WebView2 on Windows. Nothing is typed into a browser.
3. **The page draws under the title bar** on macOS (`titlebar.py`). The address carries `titlebar=inset`, the page
   adds `nx-inset` to `<html>`, and the app shell's header then sits beside the close, minimise and zoom buttons
   and drags the window (`pywebview-drag-region`). Elsewhere the window keeps its ordinary title bar.
4. **Extra windows** (`saved_windows.py`). The page asks for them through `window.pywebview.api`; the kit's
   `nativeWindows.ts` wraps the calls and falls back to browser windows. An extra window shows the app's own page
   with `?window=<key>`, outlives the main window, and when marked to open at startup is reopened where it was
   left, on the same monitor.
5. **An app bundle** (`install_app.py`, macOS). A development-linked `.app` with its own name, icon and Dock
   entry that runs the checkout with the current Python environment.

| File | What it is |
|---|---|
| `window.py` | `run()`: the main window, the title bar, the calls a page may make, restoring saved windows, quitting |
| `titlebar.py` | `inset(address)` and `draw_under(window)` for macOS |
| `saved_windows.py` | `SavedWindows`: named extra windows, their places, and which open at startup |
| `serve.py` | `serve_folder(folder)`: built files to this machine only |
| `install_app.py` | `python -m nexusui.app_window.install_app "My App" org.example.MyApp package.module:function` |
| `demo.py` | The app kit's demo as a desktop app |

What a page may call (`window.pywebview.api`): `open_window(key, name, size)`, `close_window(key)`,
`open_windows()`, `window_startup(key, on, name, size)`, `startup_windows()`, `show_main()`, `quit()`.

## An app of your own

```python
from nexusui.app_window import run

run("http://127.0.0.1:8791/", "My App", state_dir="~/.myapp", keep_running=True)
```

`keep_running=True` hides the main window when it is closed instead of quitting, for an app with a menu-bar item
or windows on other monitors; the page (or the app) then calls `quit()`.

## Not here yet

Jaeger Agent's menu-bar item, its Quick Ask window and its global shortcut are still its own. The window toolkit
is pywebview; the Tauri host in `packaging/tauri-host` is a separate way to package a station.
