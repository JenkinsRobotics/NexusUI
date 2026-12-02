#!/usr/bin/env python3
"""Install a development-linked macOS app for a Python desktop app, so it has its own Dock icon and name.

    python -m nexusui.app_window.install_app "My App" org.example.MyApp mypackage.desktop:main \\
        --icon art/AppIcon.icns --destination ~/Applications

The bundle runs this checkout with this Python environment: nothing is copied but the interpreter, so edits take
effect on the next launch. It is a local development bundle, not a signed release. A copied interpreter keeps the
Dock, NSBundle and privacy prompts attached to the app instead of to "Python". From Jaeger Agent's
scripts/install_desktop.py, December 2026.
"""

import argparse
import json
import plistlib
import shlex
import shutil
import sys
from pathlib import Path


def install(name, identity, entry, *, destination, icon=None, arguments=(), usage=None, root=None, version="0.0.0"):
    """entry: "package.module:function"; the function takes a list of arguments and returns an exit code."""
    module, _, function = entry.partition(":")
    if not module or not function:
        raise ValueError("The entry is package.module:function")
    app = Path(destination).expanduser().resolve() / f"{name}.app"
    contents, info = app / "Contents", app / "Contents/Info.plist"
    if app.exists() and (not info.exists() or plistlib.loads(info.read_bytes()).get("CFBundleIdentifier") != identity):
        raise ValueError(f"{app} belongs to another app; choose a different destination")
    for folder in (contents / "MacOS", contents / "Resources"):
        folder.mkdir(parents=True, exist_ok=True)
    if icon:
        shutil.copy2(icon, contents / "Resources/AppIcon.icns")
    executable = contents / "MacOS/AppPython"
    framework_python = Path(sys.base_prefix) / "Resources/Python.app/Contents/MacOS/Python"
    # Homebrew's bin/python is a launcher that re-execs Python.app and loses the bundle's identity.
    shutil.copy2(framework_python if framework_python.exists() else Path(sys.executable).resolve(), executable)
    site_paths = [p for p in sys.path if p.endswith("site-packages")]
    paths = [*([str(Path(root).resolve())] if root else []), *site_paths]
    boot = contents / "Resources/boot.py"
    boot.write_text("import sys, site\n" + f"[site.addsitedir(p) for p in {site_paths!r}]\n" + f"sys.path[:0] = {json.dumps(paths)}\n"
                    + f"from {module} import {function} as main\n" + f"raise SystemExit(main({list(arguments)!r} + sys.argv[1:]))\n")
    launcher = contents / "MacOS/launch"
    launcher.write_text("#!/bin/sh\n" + f"export PYTHONHOME={shlex.quote(sys.base_prefix)}\n" + "unset __PYVENV_LAUNCHER__\n"
                        + f'exec {shlex.quote(str(executable))} {shlex.quote(str(boot))} "$@"\n')
    launcher.chmod(0o755)
    info.write_bytes(plistlib.dumps({
        "CFBundleName": name, "CFBundleDisplayName": name, "CFBundleExecutable": "launch", "CFBundleIdentifier": identity,
        **({"CFBundleIconFile": "AppIcon"} if icon else {}), "CFBundlePackageType": "APPL",
        "CFBundleShortVersionString": version, "CFBundleVersion": "1", "LSMinimumSystemVersion": "12.0", "NSHighResolutionCapable": True,
        "NSAppTransportSecurity": {"NSAllowsLocalNetworking": True}, **(usage or {}),
    }))
    return app


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("name", help='the app\'s name, e.g. "My App"')
    parser.add_argument("identity", help="its bundle identifier, e.g. org.example.MyApp")
    parser.add_argument("entry", help="package.module:function to run")
    parser.add_argument("--destination", type=Path, default=Path.home() / "Applications")
    parser.add_argument("--icon", type=Path, help="an .icns file")
    parser.add_argument("--root", type=Path, help="a source folder to put on the Python path (a checkout that is not installed)")
    parser.add_argument("--microphone", help="why the app uses the microphone, shown in the macOS permission prompt")
    args = parser.parse_args(argv)
    if sys.platform != "darwin":
        parser.error("App bundles are for macOS")
    try:
        print(install(args.name, args.identity, args.entry, destination=args.destination, icon=args.icon, root=args.root,
                      usage={"NSMicrophoneUsageDescription": args.microphone} if args.microphone else None))
    except ValueError as exc:
        parser.error(str(exc))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
