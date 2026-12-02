// A small flat-shaded renderer for boxes: enough for a preview of a blocky model in a viewport. Pure functions,
// no WebGL. A real model viewer (glTF, VRM) replaces this; the viewport around it stays the same.
export type Vec = [number, number, number];
export type Box = { center: Vec; size: Vec; color: string; /** Drawn at full brightness: a screen, an eye, a light. */ glow?: boolean;
  /** Painted after what it lies on: 1 for a screen set into a face, 2 for what is drawn on that screen. */ over?: number };
export type View = { yaw: number; pitch: number; zoom: number };
export type Face = { points: [number, number][]; depth: number; fill: string };

const CORNERS: Vec[] = [[-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1], [-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]];
const SIDES: { at: number[]; normal: Vec }[] = [
  { at: [4, 5, 6, 7], normal: [0, 0, 1] }, { at: [1, 0, 3, 2], normal: [0, 0, -1] }, { at: [5, 1, 2, 6], normal: [1, 0, 0] },
  { at: [0, 4, 7, 3], normal: [-1, 0, 0] }, { at: [7, 6, 2, 3], normal: [0, 1, 0] }, { at: [0, 1, 5, 4], normal: [0, -1, 0] }];
const LIGHT: Vec = [0.35, 0.6, 0.72];
const DISTANCE = 6;

export function turned([x, y, z]: Vec, view: View): Vec {
  const cy = Math.cos(view.yaw), sy = Math.sin(view.yaw), cp = Math.cos(view.pitch), sp = Math.sin(view.pitch);
  const x1 = x * cy + z * sy, z1 = -x * sy + z * cy;
  return [x1, y * cp - z1 * sp, y * sp + z1 * cp];
}

export function shade(color: string, light: number): string {
  const n = parseInt(color.slice(1), 16), by = (v: number) => Math.round(Math.max(0, Math.min(255, v * light)));
  return `rgb(${by(n >> 16)}, ${by((n >> 8) & 255)}, ${by(n & 255)})`;
}

/** The faces to paint, farthest first, in pixels for a `width` × `height` canvas. Faces turned away are left out. */
export function project(boxes: Box[], view: View, width: number, height: number): Face[] {
  const scale = Math.min(width, height) * 0.42 * view.zoom, faces: Face[] = [];
  for (const box of boxes) {
    const corners = CORNERS.map(c => turned([box.center[0] + c[0] * box.size[0] / 2, box.center[1] + c[1] * box.size[1] / 2, box.center[2] + c[2] * box.size[2] / 2], view));
    for (const side of SIDES) {
      const normal = turned(side.normal, { ...view, zoom: 1 }), points3 = side.at.map(i => corners[i]);
      const middle = points3.reduce((sum, p) => [sum[0] + p[0] / 4, sum[1] + p[1] / 4, sum[2] + p[2] / 4] as Vec, [0, 0, 0] as Vec);
      if (normal[0] * -middle[0] + normal[1] * -middle[1] + normal[2] * (DISTANCE - middle[2]) <= 0) continue;   // it faces away from the eye
      const lit = box.glow ? 1 : 0.5 + 0.5 * Math.max(0, normal[0] * LIGHT[0] + normal[1] * LIGHT[1] + normal[2] * LIGHT[2]);
      faces.push({ depth: middle[2] + (box.over ?? 0) * 0.4, fill: shade(box.color, lit),
        points: points3.map(p => { const near = DISTANCE / (DISTANCE - p[2]); return [width / 2 + p[0] * near * scale / 2, height / 2 - p[1] * near * scale / 2] as [number, number]; }) });
    }
  }
  return faces.sort((a, b) => a.depth - b.depth);
}
