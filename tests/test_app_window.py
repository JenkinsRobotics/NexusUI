"""app_window: saved windows, the inset address, serving a folder and the app bundle."""
import json
import plistlib
import sys
import urllib.request

import pytest

from nexusui.app_window.install_app import install
from nexusui.app_window.saved_windows import SavedWindows
from nexusui.app_window.serve import serve_folder
from nexusui.app_window.titlebar import inset


class Event:
    def __init__(self):
        self.calls = []

    def __iadd__(self, call):
        self.calls.append(call)
        return self


class Window:
    def __init__(self, title, url, **options):
        self.title, self.url, self.options = title, url, options
        self.events = type("Events", (), {"closed": Event(), "closing": Event()})()
        self.shown = self.destroyed = 0
        self.x, self.y = options.get("x", 10), options.get("y", 20)
        self.width, self.height = options["width"], options["height"]

    def show(self):
        self.shown += 1

    def destroy(self):
        self.destroyed += 1


def windows(made, saved=None):
    return SavedWindows(lambda *a, **k: made.append(Window(*a, **k)) or made[-1], lambda key: f"http://x/?window={key}", saved)


def test_a_window_opens_once_and_is_forgotten_when_closed():
    made = []
    extra = windows(made)
    assert extra.open("d1", "  Desk  ", 5000) and extra.open("d1", "Desk", 512)
    assert len(made) == 1 and made[0].shown == 1 and made[0].title == "Desk" and made[0].url == "http://x/?window=d1"
    assert made[0].options["width"] == 1600 and extra.open_ids() == ["d1"]
    made[0].events.closed.calls[0]()
    assert extra.open_ids() == [] and not extra.close("d1")


def test_a_startup_window_reopens_where_it_was_and_a_popup_does_not(tmp_path):
    saved, made = tmp_path / "state/windows.json", []
    extra = windows(made, saved)
    extra.open("desk", "Desk", 512)
    extra.open("popup", "Pop-up", 512)
    assert extra.set_startup("desk", True, "Desk", 512) == ["desk"]
    made[0].x, made[0].y, made[0].width, made[0].height = 2600, -300, 800, 700  # dragged to another monitor
    extra.close_all()
    again = []
    restarted = windows(again, saved)
    restarted.restore()
    assert [w.title for w in again] == ["Desk"]
    assert {k: again[0].options[k] for k in ("x", "y", "width", "height")} == {"x": 2600, "y": -300, "width": 800, "height": 700}
    assert restarted.set_startup("desk", False) == [] and json.loads(saved.read_text()) == {}


def test_a_damaged_file_and_odd_requests_are_refused(tmp_path):
    saved = tmp_path / "windows.json"
    saved.write_text('{"../x": {"name": "n", "size": 5}, "ok": {"name": "Ok", "size": 300, "x": "left"}, "bad": 7}')
    assert windows([], saved).startup == {"ok": {"name": "Ok", "size": 300}}
    for key, size in [("../x", 256), ("", 256), ("A B", 256), (5, 256), ("d1", "big"), ("d1", True)]:
        with pytest.raises(ValueError):
            windows([]).open(key, "n", size)


def test_inset_adds_the_query_before_the_fragment(monkeypatch):
    monkeypatch.setattr(sys, "platform", "darwin")
    assert inset("http://x/#chat") == "http://x/?titlebar=inset#chat"
    assert inset("http://x/?a=1") == "http://x/?a=1&titlebar=inset"
    monkeypatch.setattr(sys, "platform", "linux")
    assert inset("http://x/#chat") == "http://x/#chat"


def test_a_folder_is_served_to_this_machine(tmp_path):
    (tmp_path / "index.html").write_text("<p>hello</p>")
    address, stop = serve_folder(tmp_path)
    try:
        assert address.startswith("http://127.0.0.1:")
        assert urllib.request.urlopen(address + "/index.html", timeout=5).read() == b"<p>hello</p>"
    finally:
        stop()


def test_the_app_bundle_runs_the_entry_and_is_not_written_over_another_app(tmp_path):
    app = install("My App", "org.example.MyApp", "mypackage.desktop:main", destination=tmp_path, arguments=["--port", "1"])
    info = plistlib.loads((app / "Contents/Info.plist").read_bytes())
    assert info["CFBundleIdentifier"] == "org.example.MyApp" and info["CFBundleExecutable"] == "launch"
    boot = (app / "Contents/Resources/boot.py").read_text()
    assert "from mypackage.desktop import main as main" in boot and "['--port', '1']" in boot
    assert (app / "Contents/MacOS/AppPython").is_file()
    with pytest.raises(ValueError):
        install("My App", "org.example.Other", "mypackage.desktop:main", destination=tmp_path)
    with pytest.raises(ValueError):
        install("X", "org.example.X", "no_function", destination=tmp_path)
