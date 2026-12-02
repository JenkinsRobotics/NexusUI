// A dashboard: readings as tiles, then plain tables.
import { useEffect, useState } from 'react';
import { Pill, StatTiles } from '../../Stats';
import { MODULES } from '../data';

export function RobotPage() {
  const [tick, setTick] = useState(0);
  useEffect(() => { const timer = setInterval(() => setTick(t => t + 1), 1500); return () => clearInterval(timer); }, []);
  const wave = (base: number, swing: number, speed: number) => Math.max(0, Math.min(1, base + Math.sin(tick * speed) * swing));
  const cpu = wave(0.42, 0.18, 0.9), memory = wave(0.71, 0.04, 0.5);
  return (
    <div className="demo-dash">
      <h2>This robot</h2><p className="nk-dim">Sample readings that move by themselves, to show the tiles.</p>
      <StatTiles stats={[
        { label: 'Processor', value: `${(cpu * 100).toFixed(1)}%`, meter: cpu, tone: cpu > 0.55 ? 'warn' : 'ok' }, { label: 'Memory', value: `${(memory * 100).toFixed(1)}%`, meter: memory, hint: '64 GB installed' },
        { label: 'Storage free', value: '2994 GB', meter: 0.25, hint: 'of 4 TB' }, { label: 'Agent', value: 'Ready', hint: 'sample-model-4b · local', tone: 'ok' }]} />
      <h3 className="nk-section-title">Modules</h3>
      <table className="demo-table framed"><thead><tr><th>Module</th><th>Version</th><th>State</th></tr></thead>
        <tbody>{MODULES.map(([name, version, tone]) => <tr key={name}><td>{name}</td><td>{version}</td><td><Pill tone={tone}>{tone === 'ok' ? 'Installed' : 'Missing'}</Pill></td></tr>)}</tbody></table>
    </div>
  );
}
