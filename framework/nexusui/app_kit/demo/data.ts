// Sample data for the demo. None of it is real: the demo is connected to nothing.
import type { Feature } from '../FeatureCards';

export type Pack = { id: string; name: string; version: string; looks: number; kind: '3D' | '2D' | 'LED'; author: string; tint: string; about: string };
export const PACKS: Pack[] = [
  { id: 'ace', name: 'Ace', version: '0.2.2', looks: 1, kind: '2D', author: 'Jenkins Robotics', tint: '#9fc6e8', about: 'Anime, 3D flattened.' },
  { id: 'atlas', name: 'Atlas', version: '0.2.0', looks: 2, kind: '3D', author: 'Jenkins Robotics', tint: '#e6e6e6', about: 'A small white helper robot with big blue eyes.' },
  { id: 'bender', name: 'Bender', version: '0.3.0', looks: 3, kind: '3D', author: 'Jenkins Robotics', tint: '#c9b79a', about: 'A portrait, a study rig and a screen face.' },
  { id: 'bitmap_man', name: 'Bitmap Man', version: '0.2.0', looks: 2, kind: 'LED', author: 'Unknown', tint: '#a9cdb7', about: 'Two eyes on an LED matrix.' },
  { id: 'cat', name: 'Cat', version: '0.2.0', looks: 2, kind: 'LED', author: 'Jenkins Robotics', tint: '#b3b0e6', about: 'A sprite cat and its LED look.' },
  { id: 'jaeger', name: 'Jaeger', version: '1.5.0', looks: 2, kind: '3D', author: 'Jenkins Robotics', tint: '#8fb0ff', about: 'The robot on this demo’s stage.' },
  { id: 'mochi', name: 'Mochi', version: '1.0.0', looks: 2, kind: '2D', author: 'Jenkins Robotics', tint: '#f3b49a', about: 'The companion robot’s own face.' },
  { id: 'vita', name: 'Vita', version: '0.2.2', looks: 2, kind: '3D', author: 'Jenkins Robotics', tint: '#e3a9c4', about: 'Artist model, flattened.' },
];

export type Output = { id: string; name: string; kind: 'display' | 'sound'; what: string; detail: string; icon: string; on: boolean | null };
export const OUTPUTS: Output[] = [
  { id: 'panel', name: 'Hardware panel', kind: 'display', what: 'Physical panel', detail: '64 × 64 · RGB', icon: 'display', on: null },
  { id: 'desk', name: 'Desk display', kind: 'display', what: 'Virtual display', detail: '512 × 512', icon: 'window', on: false },
  { id: 'speaker', name: 'Speaker', kind: 'sound', what: 'Sound output', detail: 'System default', icon: 'audio', on: true },
  { id: 'microphone', name: 'Microphone', kind: 'sound', what: 'Sound input', detail: 'Desk microphone', icon: 'mic', on: false },
];

export type Chat = { id: string; title: string; when: string; pinned?: boolean };
export const CHATS: Chat[] = [
  { id: 'c1', title: 'Morning check-in', when: 'Dec 1', pinned: true }, { id: 'c2', title: 'Trip plan', when: 'Nov 30' },
  { id: 'c3', title: 'Review notes', when: 'Nov 28' }, { id: 'c4', title: 'Servo calibration', when: 'Nov 27' }];
export const REPLY = 'This is the kit’s demo: no agent is connected, so this answer is a fixed sentence.';

export type Task = { id: string; name: string; owner: string; status: 'Running' | 'Queued' | 'Done' | 'Failed'; progress: number; started: string };
export const TASKS: Task[] = [
  { id: 't1', name: 'Summarise the calibration log', owner: 'Helper 1', status: 'Running', progress: 0.62, started: '10:42' },
  { id: 't2', name: 'Check the panel driver version', owner: 'Jaeger', status: 'Done', progress: 1, started: '10:31' },
  { id: 't3', name: 'Draft the trip packing list', owner: 'Helper 2', status: 'Queued', progress: 0, started: '—' },
  { id: 't4', name: 'Fetch the weather for Friday', owner: 'Helper 1', status: 'Failed', progress: 0.2, started: '09:58' },
  { id: 't5', name: 'Tidy the workspace folder', owner: 'Jaeger', status: 'Done', progress: 1, started: '09:40' },
];

export type FileRow = { id: string; name: string; kind: string; size: string; changed: string; text: string };
export const FILES: FileRow[] = [
  { id: 'f1', name: 'calibration-summary.md', kind: 'Markdown', size: '4 KB', changed: 'Today 10:44', text: '# Calibration summary\n\nPan: centred at 1502 µs.\nTilt: centred at 1488 µs.\nBoth within 1% of nominal.' },
  { id: 'f2', name: 'packing-list.txt', kind: 'Text', size: '1 KB', changed: 'Yesterday', text: 'Charger\nSpare panel cable\nTripod' },
  { id: 'f3', name: 'panel-driver.json', kind: 'JSON', size: '2 KB', changed: 'Nov 28', text: '{\n  "driver": "hub75",\n  "version": "2.3.1",\n  "size": [64, 64]\n}' },
];

export type Model = { id: string; name: string; where: 'Local' | 'Cloud'; context: string; size: string };
export const MODELS: Model[] = [
  { id: 'm1', name: 'sample-model-4b', where: 'Local', context: '8k', size: '2.6 GB' }, { id: 'm2', name: 'sample-model-12b', where: 'Local', context: '32k', size: '7.4 GB' },
  { id: 'm3', name: 'sample-cloud-large', where: 'Cloud', context: '200k', size: '—' }];

export const SHORTCUTS: [string, string][] = [['New chat', '⇧⌘N'], ['Search chats', '⌘K'], ['Show or hide the section panel', '⌘B'], ['Voice mode', '⌥Space'], ['Quick Ask', '⌃Space']];
export const MODULES: [string, string, 'ok' | 'warn'][] = [['Agent', '1.5.0', 'ok'], ['Animation', '0.9.2', 'ok'], ['Hardware', 'not installed', 'warn'], ['Voice', '0.7.1', 'ok']];

export const FEATURES: Feature[] = [
  { status: 'Welcome', title: 'App kit', text: 'The parts a NexusUI app’s pages are made of, in one app laid out as Jaeger Agent is.', icon: 'sparkles', tint: '#2f4de0', lead: true },
  { status: 'Part', title: 'Tabs and panes', text: 'Editor tabs over views that sit side by side and resize by dragging the line between them.', icon: 'window', tint: '#9fc6e8' },
  { status: 'Part', title: '3D viewport', text: 'Drag to orbit, scroll to zoom, with a floating bar of controls over its foot.', icon: 'face', tint: '#8fb0ff' },
  { status: 'Part', title: 'Collections', text: 'A toolbar, then the items as a table or as cards, with a details panel beside them.', icon: 'library', tint: '#a9cdb7' },
  { status: 'Part', title: 'Chat', text: 'Messages with actions, a composer with a line of controls, and grouped saved chats.', icon: 'comment', tint: '#f3b49a' },
  { status: 'Part', title: 'Settings', text: 'Single-topic pages of flat rows: the name and its explanation on the left, the control on the right.', icon: 'settings', tint: '#b3b0e6' },
  { status: 'Desktop', title: 'Its own window', text: 'python -m nexusui.app_window opens this demo as a desktop app, with extra windows that remember their place.', icon: 'display', tint: '#e6d39a' },
];
