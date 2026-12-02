// A stage beside a tabbed panel: the 3D viewport on the left, and on the right what can be told to it, its files
// and its looks.
import { useState } from 'react';
import { PanelTabs } from '../../PanelTabs';
import { Pill } from '../../Stats';
import { Switch } from '../../Switch';
import { FEELINGS } from '../stage/robot';
import { FRONT, Stage, type Pose } from '../stage/Stage';

const TABS = ['Animate', 'Assets', 'Looks'] as const;
const ASSETS: [string, string, string][] = [['avatar.yaml', 'text', '22 KB'], ['rigs/jaeger.json', 'text', '48 KB'], ['art/card.png', 'picture', '1.2 MB'], ['audio/hello.wav', 'sound', '310 KB'], ['models/head.glb', 'model', '4.8 MB']];

export function PackDemoPage({ pose, onPose }: { pose: Pose; onPose: (p: Pose) => void }) {
  const [tab, setTab] = useState<typeof TABS[number]>('Animate');
  return (
    <div className="demo-pack">
      <div className="demo-pack-bar">
        <label>Pack <select aria-label="Pack" defaultValue="jaeger"><option value="jaeger">Jaeger</option><option>Atlas</option><option>Vita</option></select></label>
        <label>Look <select aria-label="Look"><option>block rig · 3D</option><option>mascot · 2D</option></select></label>
        <span className="nk-dim">Drag the avatar to turn it. Scroll to zoom.</span>
      </div>
      <div className="demo-pack-body">
        <div className="demo-pack-stage"><Stage pose={pose} onPose={onPose} /></div>
        <aside className="demo-pack-side">
          <PanelTabs tabs={TABS} current={tab} onSelect={setTab} label="Pack" />
          <div className="demo-pack-pane">
            {tab === 'Animate' ? <>
              <h4 className="nk-section-title">Feelings</h4>
              <div className="nk-chips demo-wrap">{FEELINGS.map(f => <button type="button" key={f} aria-pressed={pose.feeling === f} onClick={() => onPose({ ...pose, feeling: f })}>{f}</button>)}</div>
              <h4 className="nk-section-title">Mouth</h4>
              <label className="nk-field"><span>Speaking</span><Switch checked={pose.speaking} onChange={speaking => onPose({ ...pose, speaking })} label="Speaking" /></label>
              <label className="nk-slider">Jaw <input type="range" min="0" max="1" step="0.05" value={pose.jaw} onChange={e => onPose({ ...pose, jaw: +e.target.value })} /><output>{pose.jaw.toFixed(2)}</output></label>
              <h4 className="nk-section-title">View</h4>
              <label className="nk-slider">Turn <input type="range" min="-3.14" max="3.14" step="0.01" value={pose.view.yaw} onChange={e => onPose({ ...pose, view: { ...pose.view, yaw: +e.target.value } })} /><output>{Math.round(pose.view.yaw * 57.3)}°</output></label>
              <label className="nk-slider">Zoom <input type="range" min="0.5" max="3" step="0.05" value={pose.view.zoom} onChange={e => onPose({ ...pose, view: { ...pose.view, zoom: +e.target.value } })} /><output>{Math.round(pose.view.zoom * 100)}%</output></label>
              <button type="button" className="nk-button" onClick={() => onPose({ view: FRONT, feeling: 'neutral', speaking: false, jaw: 0 })}>Stop everything</button>
            </> : tab === 'Assets' ? <table className="demo-table"><thead><tr><th>File</th><th>Kind</th><th>Size</th></tr></thead><tbody>{ASSETS.map(([name, kind, size]) => <tr key={name}><td>{name}</td><td>{kind}</td><td>{size}</td></tr>)}</tbody></table>
              : <ul className="demo-activity"><li><span><b>block rig</b><br /><small className="nk-dim">3D · plays as a live body</small></span><Pill tone="ok">On stage</Pill></li>
                <li><span><b>mascot</b><br /><small className="nk-dim">2D · plays as clips</small></span><Pill>Ready</Pill></li>
                <li><span><b>screen face</b><br /><small className="nk-dim">needs a screen body to wear it</small></span><Pill tone="warn">Not a body</Pill></li></ul>}
          </div>
        </aside>
      </div>
    </div>
  );
}
