// The demo's avatar: a blocky robot head and shoulders, as boxes for the kit's viewport. It bobs, blinks, takes a
// feeling and moves its mouth when speaking.
import type { Box } from '../../boxes3d';

export const FEELINGS = ['neutral', 'joy', 'surprised', 'sleepy'] as const;
export type Feeling = typeof FEELINGS[number];
const FACE: Record<Feeling, { eye: number; lift: number; mouth: [number, number] }> = {
  neutral: { eye: 0.28, lift: 0, mouth: [0.3, 0.06] }, joy: { eye: 0.12, lift: 0.06, mouth: [0.44, 0.1] },
  surprised: { eye: 0.4, lift: 0.02, mouth: [0.16, 0.18] }, sleepy: { eye: 0.05, lift: -0.04, mouth: [0.2, 0.04] },
};
const WHITE = '#f1f2f4', BLUE = '#4d7cff', SCREEN = '#0b0c0e', LIGHT = '#a9dcff';

export function robot(seconds: number, feeling: Feeling, speaking: boolean, jaw = 0): Box[] {
  const face = FACE[feeling], bob = Math.sin(seconds * 1.6) * 0.03, blink = seconds % 4.2 < 0.12 ? 0.03 : face.eye;
  const mouth = speaking ? 0.06 + Math.abs(Math.sin(seconds * 9)) * 0.16 : face.mouth[1] + jaw * 0.22;
  const at = (x: number, y: number, z: number): [number, number, number] => [x, y + bob, z];
  return [
    { center: [0, -1.0, 0], size: [1.15, 0.9, 0.75], color: WHITE }, { center: [0, -0.92, 0.39], size: [0.3, 0.3, 0.03], color: BLUE, glow: true, over: 1 },
    { center: [0, -0.45, 0], size: [0.42, 0.22, 0.42], color: '#b9bdc4' },
    { center: at(0, 0.35, 0), size: [1.5, 1.3, 1.2], color: WHITE }, { center: at(0, 0.33, 0.61), size: [1.16, 0.96, 0.04], color: SCREEN, glow: true, over: 1 },
    { center: at(-0.3, 0.42 + face.lift, 0.645), size: [0.2, blink, 0.02], color: LIGHT, glow: true, over: 2 }, { center: at(0.3, 0.42 + face.lift, 0.645), size: [0.2, blink, 0.02], color: LIGHT, glow: true, over: 2 },
    { center: at(0, 0.06, 0.645), size: [face.mouth[0], mouth, 0.02], color: '#7cc8ff', glow: true, over: 2 },
    { center: at(-0.83, 0.35, 0), size: [0.16, 0.56, 0.5], color: BLUE }, { center: at(0.83, 0.35, 0), size: [0.16, 0.56, 0.5], color: BLUE },
    { center: at(0, 1.08, 0.1), size: [0.42, 0.2, 0.5], color: BLUE },
    { center: at(-0.56, 1.2, 0), size: [0.08, 0.5, 0.08], color: WHITE }, { center: at(0.56, 1.2, 0), size: [0.08, 0.5, 0.08], color: WHITE },
  ];
}
