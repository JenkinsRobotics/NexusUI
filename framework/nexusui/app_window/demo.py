"""The app kit's demo in a window of its own:  python -m nexusui.app_window

Serves the built demo (app_kit/demo_dist) to this machine only and opens it as a desktop app: the header beside
the window's buttons on macOS, and extra windows from the chat's stage (its Pop out button)."""

import sys
from pathlib import Path

from .serve import serve_folder
from .window import run

DEMO = Path(__file__).resolve().parents[1] / "app_kit/demo_dist"


def main(argv=None):
    if not (DEMO / "index.html").is_file():
        sys.exit("Build the demo first:  npm run kit:build")
    address, stop = serve_folder(DEMO)
    try:
        run(address + "/", "NexusUI app kit", state_dir=Path.home() / ".nexusui/app-kit-demo")
    finally:
        stop()
    return 0
