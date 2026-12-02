// The avatar on a stage: the kit's 3D viewport with its floating bar (framing, feelings, pop out). The same view
// is used in the chat's pane, on the Pack demo page and in a window of its own.
import { useState } from 'react';
import type { View } from '../../boxes3d';
import { FloatBar, FloatButton, FloatPop } from '../../FloatBar';
import { Viewport3D } from '../../Viewport3D';
import { openWindow, windowKey } from '../../nativeWindows';
import { FEELINGS, robot, type Feeling } from './robot';

export const FRONT: View = { yaw: 0, pitch: 0.08, zoom: 1 };
const TURNS: [string, number][] = [['Front', 0], ['Three-quarter', 0.65], ['Side', 1.5708], ['Back', 3.14159]];
export type Pose = { view: View; feeling: Feeling; speaking: boolean; jaw: number };
export const REST: Pose = { view: FRONT, feeling: 'neutral', speaking: false, jaw: 0 };

export function Stage({ pose, onPose, onClose, bar = true }: { pose: Pose; onPose: (pose: Pose) => void; onClose?: () => void; bar?: boolean }) {
  const [pop, setPop] = useState<'' | 'framing' | 'feelings'>('');
  const { view } = pose, set = (next: Partial<View>) => onPose({ ...pose, view: { ...view, ...next } });
  return (
    <div className="demo-stage">
      <Viewport3D label="The avatar" view={view} onView={next => onPose({ ...pose, view: next })} scene={t => robot(t, pose.feeling, pose.speaking, pose.jaw)} />
      {bar ? <FloatBar label="Avatar view controls">
        {windowKey() ? null : <FloatButton icon="window" label="Pop out as a window" onClick={() => void openWindow('avatar', 'Avatar window')} />}
        <FloatButton icon="frame" label="Framing" expanded={pop === 'framing'} onClick={() => setPop(pop === 'framing' ? '' : 'framing')} />
        <FloatButton icon="sparkles" label="Feelings" expanded={pop === 'feelings'} onClick={() => setPop(pop === 'feelings' ? '' : 'feelings')} />
        <FloatButton icon="audio" label="Speaking" pressed={pose.speaking} onClick={() => onPose({ ...pose, speaking: !pose.speaking })} />
        {onClose ? <FloatButton icon="close" label="Close the avatar view" onClick={onClose} /> : null}
        {pop === 'framing' ? <FloatPop label="Framing">
          <div className="nk-chips">{TURNS.map(([name, yaw]) => <button type="button" key={name} aria-pressed={Math.abs(view.yaw - yaw) < 0.01} onClick={() => set({ yaw })}>{name}</button>)}</div>
          <div className="nk-chips"><button type="button" aria-label="Further away" onClick={() => set({ zoom: Math.max(0.5, view.zoom - 0.25) })}>−</button>
            <button type="button" disabled>{Math.round(view.zoom * 100)}%</button>
            <button type="button" aria-label="Closer" onClick={() => set({ zoom: Math.min(3, view.zoom + 0.25) })}>+</button>
            <button type="button" onClick={() => onPose({ ...pose, view: FRONT })}>Reset</button></div>
        </FloatPop> : null}
        {pop === 'feelings' ? <FloatPop label="Feelings"><div className="nk-chips">{FEELINGS.map(f => <button type="button" key={f} aria-pressed={pose.feeling === f} onClick={() => onPose({ ...pose, feeling: f })}>{f}</button>)}</div></FloatPop> : null}
      </FloatBar> : null}
    </div>
  );
}
