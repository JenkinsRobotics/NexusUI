# NexusUI app kit

What a NexusUI desktop app's pages are made of: tabs, panes, collection views, settings pages, the message box and
the small parts they share. The frame around the pages (rail, section panel, header, foot menus, bottom tray) is the
app shell in `../app_shell`.

Every part here was first built in Jaeger Agent's desktop app in November and December 2026, in the look of the
Codex desktop app and Aether UI, and then moved here without Jaeger Agent's own logic. The demo is that app's layout
on sample data.

## See it

```sh
npm run kit                                                    # a dev server
python3 -m http.server -d framework/nexusui/app_kit/demo_dist  # the committed build, no Node.js needed
npm run kit:build                                              # rebuild demo_dist after a change
```

As a desktop app, in its own window (see `../app_window`): `python -m nexusui.app_window`.

The demo's pages, and what each one shows. The pages are for looking at the parts: their buttons change what is on
screen, and nothing is saved or sent.

| Page | Parts |
|---|---|
| Chat | `Tabs` over `Panes`; `Messages` with actions, folded steps and a table in an answer; `Composer`; the avatar on a `Viewport3D` with a `FloatBar`; workspace and activity panes; `GroupedList` of saved chats in the section panel; the shell's + menu, right toggle and bottom tray |
| Agent space › Tasks | `StatTiles`, then a `Collection` table with `Pill` and `Progress` cells, status chips, sorting and details |
| Agent space › Workspace | A table of files with the chosen file's text in the `DetailsPanel` |
| Avatar › Avatar library | `Collection` with pictures: gallery by default, sortable list, kind chips, filter, `BarMenu` for Sort and View |
| Avatar › Pack demo | `Viewport3D` beside a panel with `PanelTabs`: feelings, sliders, a switch, an assets table, looks with pills |
| Robot › This robot | A dashboard: `StatTiles` with meters that move, and a plain table |
| Robot › Outputs | `Collection` of things that switch: a `Switch` in each row and card, create and remove; a display's switch opens an extra window |
| Settings › General, Keyboard, Models, Voice | `SettingsPage`, `SettingsSection`, `SettingRow` with a switch, a select, a field, a slider, buttons; the shell's searchable, grouped panel |
| Settings › About | `SettingRow` with values, and `FeatureCards` |

## The parts

One part a file, with its stylesheet beside it. A part imports its own CSS.

| Part | File | What it is |
|---|---|---|
| `Tabs` | `Tabs.tsx`, `tabs.css` | Editor tabs: the strip in the panel shade, the open tab in the page's colour with rounded top corners. Arrow keys move, middle click closes, `busy` locks the others. |
| `Panes` | `Panes.tsx`, `panes.css` | Views side by side, edge to edge, with a line between that drags. Widths are remembered per `id`. No title strips. |
| `Collection`, `CollectionBar`, `BarButton` | `Collection.tsx`, `collection.css` | A page of items: toolbar on top (chips left, filter in the middle, tools right), then the items beside a details panel. |
| `CollectionList`, `NameCell` | same | The items as a table with sortable headers; the first column is a picture and two lines. |
| `CollectionGallery` | same | The items as cards: picture, name, a line, an optional badge and a control beside the name. |
| `DetailsPanel`, `Facts` | same | The panel beside the items; says what to select when empty. `.nk-field` is a labelled control inside it. |
| `BarMenu` | `BarMenu.tsx` | A toolbar button that opens a short menu with the chosen item ticked (Sort, View). |
| `SettingsPage`, `SettingsSection`, `SettingRow` | `Settings.tsx`, `settings.css` | Single-topic pages of flat rows: name and explanation left, one control right. No cards. |
| `Switch` | `Switch.tsx` | An on/off switch (the shell's `.nx-switch`). |
| `Composer`, `ComposerIcon` | `Composer.tsx`, `composer.css` | The message box: text on top, a line of controls, a round action button that is Send when there is text. |
| `FloatBar`, `FloatButton`, `FloatPop` | `FloatBar.tsx`, `float-bar.css` | A pill of icon buttons floating over the foot of a view, and the small panel a button opens. |
| `Messages`, `Message`, `MessageSteps` | `Messages.tsx`, `messages.css` | A conversation: the person's words as bubbles on the right, answers as text on the left, a quiet row of actions under each. Scrolls at its container's edge. |
| `GroupedList` | `GroupedList.tsx`, `grouped-list.css` | A list in named groups for a side panel (saved chats: Pinned, Recent), with a remove button on hover. |
| `Viewport3D` | `Viewport3D.tsx`, `boxes3d.ts`, `viewport.css` | A 3D viewport: drag or arrow keys to orbit, scroll to zoom. Draws flat-shaded boxes (`boxes3d.ts`, no WebGL); a real model viewer replaces the drawing and keeps the viewport. |
| `PanelTabs` | `PanelTabs.tsx`, `panel-tabs.css` | Small tabs inside a panel. |
| `StatTiles`, `Pill`, `Progress` | `Stats.tsx`, `stats.css` | Readings as tiles with a meter, a status word as a pill, a thin progress bar for a table cell. |
| `nativeWindows` | `nativeWindows.ts` | Extra windows from a page: native in the desktop app (`../app_window`), browser windows otherwise. |
| `FeatureCards` | `FeatureCards.tsx`, `feature-cards.css` | A row of cards that scrolls sideways: words left, a tinted picture right. |
| `useStored` | `stored.ts` | A view preference kept on the device (which view, whether Details is open). |
| controls | `controls.css` | `.nk-page` (a scrolling page with plain fields), `.nk-button`, `.nk-slider`, `.nk-section-title`, `.nk-dim`, `.nk-sr`. |

## Use it

Copy `app_shell` and `app_kit` into the app's source and own the copies, as with the shell (Jaeger rule: copy the
look, never import it across repositories). The kit needs `nexus-theme.css` and `app-shell.css` loaded first, and
React 18.

Rules the parts follow, to keep when adding one:

- The app owns the data. A part shows what it is given and reports what was pressed; it does not fetch, filter or save.
- Class names start with `nk-`; the shell's start with `nx-`. Colours, radii and fonts come only from the theme's
  variables.
- Icon-only buttons have a label, switches and tabs have their roles, and everything works from the keyboard.
- One responsibility a file. A new part gets its own file, its stylesheet, a row in the table above and a place in
  the demo.

Not here yet: pinning, grouping and renaming in the saved-chats list, and the stream views of a real avatar, which
are still Jaeger Agent's own. `Viewport3D` draws boxes only.
