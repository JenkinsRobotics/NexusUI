// Sample data for the demo. None of it is real: the demo is connected to nothing.
import type { Feature } from '../FeatureCards';

export type Pack = { id: string; name: string; version: string; looks: number; kind: '3D' | '2D' | 'LED'; author: string; tint: string; about: string };
export const PACKS: Pack[] = [
  { id: 'ace', name: 'Ace', version: '0.2.2', looks: 1, kind: '2D', author: 'Jenkins Robotics', tint: '#9fc6e8', about: 'Anime, 3D flattened.' },
  { id: 'atlas', name: 'Atlas', version: '0.2.0', looks: 2, kind: '3D', author: 'Jenkins Robotics', tint: '#e6e6e6', about: 'A small white helper robot with big blue eyes.' },
  { id: 'bender', name: 'Bender', version: '0.3.0', looks: 3, kind: '3D', author: 'Jenkins Robotics', tint: '#c9b79a', about: 'A portrait, a study rig and a screen face.' },
  { id: 'bitmap_man', name: 'Bitmap Man', version: '0.2.0', looks: 2, kind: 'LED', author: 'Unknown', tint: '#a9cdb7', about: 'Two eyes on an LED matrix.' },
  { id: 'cat', name: 'Cat', version: '0.2.0', looks: 2, kind: 'LED', author: 'Jenkins Robotics', tint: '#b3b0e6', about: 'A sprite cat and its LED look.' },
  { id: 'mochi', name: 'Mochi', version: '1.0.0', looks: 2, kind: '2D', author: 'Jenkins Robotics', tint: '#f3b49a', about: 'The companion robot’s own face.' },
  { id: 'vita', name: 'Vita', version: '0.2.2', looks: 2, kind: '3D', author: 'Jenkins Robotics', tint: '#e3a9c4', about: 'Artist model, flattened.' },
];

export type Output = { id: string; name: string; kind: 'display' | 'sound'; what: string; detail: string; icon: string; on: boolean | null };
export const OUTPUTS: Output[] = [
  { id: 'panel', name: 'Hardware panel', kind: 'display', what: 'Physical panel', detail: '64 × 64 · RGB', icon: 'display', on: null },
  { id: 'desk', name: 'Desk display', kind: 'display', what: 'Virtual display', detail: '512 × 512', icon: 'window', on: true },
  { id: 'speaker', name: 'Speaker', kind: 'sound', what: 'Sound output', detail: 'System default', icon: 'audio', on: true },
  { id: 'microphone', name: 'Microphone', kind: 'sound', what: 'Sound input', detail: 'Desk microphone', icon: 'mic', on: false },
];

export const CHATS = [{ id: 'c1', title: 'Morning check-in', when: 'Dec 1' }, { id: 'c2', title: 'Trip plan', when: 'Nov 30' }, { id: 'c3', title: 'Review notes', when: 'Nov 28' }];
export const REPLY = 'This is the kit’s demo: no agent is connected, so this answer is a fixed sentence.';

export const FEATURES: Feature[] = [
  { status: 'Welcome', title: 'App kit', text: 'The parts a NexusUI app’s pages are made of, in one app laid out as Jaeger Agent is.', icon: 'sparkles', tint: '#2f4de0', lead: true },
  { status: 'Component', title: 'Tabs and panes', text: 'Editor tabs over views that sit side by side and resize by dragging the line between them.', icon: 'window', tint: '#9fc6e8' },
  { status: 'Component', title: 'Collections', text: 'A toolbar, then the items as a table or as cards, with a details panel beside them.', icon: 'library', tint: '#a9cdb7' },
  { status: 'Component', title: 'Settings', text: 'Single-topic pages of flat rows: the name and its explanation on the left, the control on the right.', icon: 'settings', tint: '#b3b0e6' },
  { status: 'Component', title: 'Composer', text: 'One rounded message box with a line of controls and a round action button.', icon: 'comment', tint: '#f3b49a' },
];
