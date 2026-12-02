"""nexusui.app_window: an app in its own desktop window, as Jaeger Agent's is. See README.md."""

from .saved_windows import SavedWindows
from .serve import serve_folder
from .titlebar import draw_under, inset
from .window import run

__all__ = ["SavedWindows", "draw_under", "inset", "run", "serve_folder"]
