# Tauri host: a packagable desktop app (reference)

Moved here from Mochi on December 1, 2026 (Mochi `desktop-ui/` and its build tools, as of Mochi commit `2897d75`).
**It is not part of NexusUI's framework, is not built or tested by this repository, and does not run as it stands.**
It is kept because it is a worked example of something NexusUI does not do yet: shipping an app as one relocatable,
double-clickable package.

## What it is

A Rust program (Tauri 2) that opens a native window on a React page and runs a Python service beside it as a
child process, talking over the child's own input and output pipes. Built for macOS on Apple Silicon. Its last
state in Mochi was release candidate 5.3.0-rc.4: a relocatable `.app` holding the Rust host, the page, an avatar
bundle and a frozen Python runtime. It passed relocated launch, animation, agent-tool and voice playback checks;
signing, a clean-install first run and release qualification were not done (`docs/RELEASE_READINESS.md`).

## How it differs from a NexusUI app

A NexusUI app is a Python process that opens its own window around its loopback page (`nexusui/desktop.py`,
pywebview). Both show the page in the system's web view. The difference is what starts first and what is shipped:

| | NexusUI app today | This host |
| --- | --- | --- |
| Starts | Python, which opens the window | a Rust binary, which starts Python |
| Needs on the machine | a Python environment with the app's packages | nothing: Python is frozen inside the package |
| Result | run from a checkout | a `.app` that can be copied and double-clicked |
| Page talks to Python by | HTTP on a loopback port | the host's commands, relayed over pipes |

## Why it does not run here

The Python service it hosted was Mochi's old companion runtime, which Mochi removed on November 30, 2026 (its
Qt-era app). `src-tauri/src/main.rs` and `tools/` still name that service, Mochi's `avatar.toml`, its `venv` and its
`dist/` folder. To use this for a NexusUI app, those names become the app's own, and the pipe protocol is either
kept or replaced by pointing the window at the app's loopback page, which is the smaller change.

## What is here

```
src/ index.html package.json tsconfig.json prepare_assets.py   the page the host showed (React)
src-tauri/                                                     the Rust host: main.rs, tauri.conf.json, capabilities, icon
tools/build_rust_desktop.py                                    builds the page and the host, assembles the .app (macOS)
tools/build_macos_launcher.py, macos_launcher.c                a small native launcher for the Python side
tools/qualify_release.py                                       checks a candidate copied away from its build tree
tools/sample_process_resources.py                              samples the host's and the service's CPU and memory
tools/freeze-hooks/                                            a PyInstaller hook the frozen service needed
docs/                                                          Mochi's notes: architecture and limits, release readiness, the test checklist
```

No build output is kept (`node_modules/`, `dist/`, `src-tauri/target/`).

## If this becomes part of the framework

The useful end state is one command that packages any NexusUI app: build its page, freeze its Python, wrap both in
a host, sign it. What this folder already settles: the host and capability configuration, how a relocatable app
finds its own resources (`main.rs`), and the checks a packaged copy must pass. What it leaves open: signing and
notarisation, a first-run experience with no model caches, and Windows and Linux.
