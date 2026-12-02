# NexusUI app shell

The standard app container and navigation bar for NexusUI desktop apps (a Python server, a web screen, a pywebview
window). It recreates Aether UI's navigation as Aether Studio shows it (`ApplicationSidebar`, variant `captioned`),
the sidebar home frame, and the status bar. The source is November 27, 2026 Aether-UI.

The frame, as Codex lays its window out:

- **Rail, full height.** The brand at the top (pressing it shows or hides the section names), one button per section,
  single tools and the bottom sections (settings) at the foot, then the profile. The rail never collapses.
- **Header** across the top: on the left the button that docks the section's panel or lets it float, the title, then
  a + and a toggle for the app's own right-hand panel.
- **Panel.** A section's pages, and whatever else the section gives (`panel`, e.g. the saved chats). Docked, it has
  its own column beside the rail. Floating, it opens over the page when a section button is pointed at or pressed,
  and the page keeps the room. Under 760px it always floats.
- **Dividers and foot menus.** A line runs down the rail's edge; `divider: true` on a section draws one above it;
  `menus` are buttons at the rail's foot that open a small menu beside it (connection, the robot's avatar).
- **Under the title bar.** With `nx-inset` on `<html>` (a macOS window whose page draws under its title bar) the
  header sits beside the window's buttons and drags the window (`pywebview-drag-region`).
- **Bottom tray.** `tray` (React) or `shell.tray` (plain JS) is a pane under the page, shown by the header's
  bottom toggle (`header.bottom`). The header's three toggles sit together on the right.
- **Main area:** the app's own pages, one rounded surface.
- **Status bar** across the bottom.

It changes only the container and the navigation bar. What a page shows stays the app's.

The parts for the pages themselves (tabs, panes, collection views, settings pages, the message box) are the app kit
in `../app_kit`, with a demo that shows the shell and every part together.

## Use it

Copy this folder into the app's source and own the copy (Jaeger rule: copy Aether's look, never import it). It needs
the Aether tokens (`--aether-color-*`, `--aether-font-family`) that the Jaeger apps already copy.

| File | For |
|---|---|
| `app-shell.css` | The styles, shared by both versions |
| `AppShell.tsx` | React apps: `<AppShell id brand sections current onSelect tools settings apps profile status>{page}</AppShell>` |
| `app-shell.js` | Plain-JS apps: `mountAppShell(root, config)` moves `root`'s content into the shell's main area and returns setters |
| `icons.js` | Aether's icons (copied SVG markup) by name |

Both versions remember the rail's width and whether the panel is docked per app on the device (`localStorage`).

Apps using it: Jaeger AI's NexusUI app (`jaeger_ai/interfaces/nexus`), Jaeger Agent's UI (`ui/`), Jaeger Avatar
(`app/web`).

## The look and the rail (December 2026)

- `nexus-theme.css` is NexusUI's look: neutral dark greys, rounder shapes, one quiet accent, and the shell's own
  sizes (`--nx-*`). Load it after the Aether tokens; it gives the same `--aether-*` names new values, so an app's
  existing rules take the look without being edited. Copy it with the shell.
- The page is one rounded surface set into the window. Selection is a grey fill, not the accent.
- A section: `{ id, title, icon, items, bottom?, panel? }`. An item with `hidden: true` is a page of the section
  that the panel does not list, because pressing the section opens it.
- `demo.html` shows the shell with sample sections. Serve this folder and open it (`?dock=0` starts floating).
