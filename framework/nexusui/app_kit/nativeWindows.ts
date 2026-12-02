// Extra windows of the app, from a page. In the desktop app (nexusui.app_window) they are native windows that
// outlive the main one and can reopen at startup where they were left; in a browser they are browser windows.
// An extra window loads the app's own page with ?window=<key>: the app decides what that shows.
type Desk = {
  open_window: (key: string, name: string, size: number) => Promise<boolean>; close_window: (key: string) => Promise<boolean>; open_windows: () => Promise<string[]>;
  window_startup: (key: string, on: boolean, name: string, size: number) => Promise<string[]>; startup_windows: () => Promise<string[]>;
};
const desk = () => (window as unknown as { pywebview?: { api?: Partial<Desk> } }).pywebview?.api;

/** The key of the extra window this page is in, or '' in the main window. */
export const windowKey = () => new URLSearchParams(location.search).get('window') ?? '';
/** True in the desktop app, which can keep windows and reopen them at startup. */
export const isDesktop = () => Boolean(desk()?.open_window);

export async function openWindow(key: string, name: string, size = 512): Promise<void> {
  const api = desk();
  if (api?.open_window) await api.open_window(key, name, size);
  else window.open(`${location.pathname}?window=${key}`, `nexus-window-${key}`, `popup,width=${size},height=${size}`);
}
export const closeWindow = (key: string): Promise<unknown> => desk()?.close_window?.(key) ?? Promise.resolve();
export const openWindows = (): Promise<string[]> => desk()?.open_windows?.().catch(() => []) ?? Promise.resolve([]);
export const setWindowStartup = (key: string, on: boolean, name: string, size = 512): Promise<string[]> => desk()?.window_startup?.(key, on, name, size) ?? Promise.resolve([]);
export const startupWindows = (): Promise<string[]> => desk()?.startup_windows?.().catch(() => []) ?? Promise.resolve([]);
