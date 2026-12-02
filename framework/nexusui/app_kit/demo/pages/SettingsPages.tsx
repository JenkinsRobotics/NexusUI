// Settings pages: flat rows with a switch, a select, a field or a value; About adds the feature cards.
import { useState } from 'react';
import { FeatureCards } from '../../FeatureCards';
import { SettingRow, SettingsPage, SettingsSection } from '../../Settings';
import { Switch } from '../../Switch';
import { Pill } from '../../Stats';
import { FEATURES, MODELS, SHORTCUTS } from '../data';

export function GeneralSettings() {
  const [motion, setMotion] = useState(false), [enter, setEnter] = useState(true), [notify, setNotify] = useState(true), [name, setName] = useState('Jaeger');
  return (
    <SettingsPage title="General" hint="Preferences for this app’s windows." actions={<button type="button" className="nk-button primary">Save</button>}>
      <SettingsSection>
        <SettingRow label="Robot name" hint="What the agent is called in the app."><input value={name} onChange={e => setName(e.target.value)} aria-label="Robot name" /></SettingRow>
        <SettingRow label="Theme"><select aria-label="Theme" defaultValue="dark"><option value="dark">Dark</option><option value="system">Match the system</option></select></SettingRow>
        <SettingRow label="Text size"><select aria-label="Text size" defaultValue="m"><option value="s">Small</option><option value="m">Medium</option><option value="l">Large</option></select></SettingRow>
      </SettingsSection>
      <SettingsSection title="Behaviour">
        <SettingRow label="Enter sends a message" hint="When off, use ⌘/Ctrl+Enter. Shift+Enter always adds a line."><Switch checked={enter} onChange={setEnter} label="Enter sends a message" /></SettingRow>
        <SettingRow label="Notify when a task finishes" hint="Uses system notifications when this window is in the background."><Switch checked={notify} onChange={setNotify} label="Notify when a task finishes" /></SettingRow>
        <SettingRow label="Reduce interface motion"><Switch checked={motion} onChange={setMotion} label="Reduce interface motion" /></SettingRow>
      </SettingsSection>
    </SettingsPage>
  );
}

export function VoiceSettings() {
  const [speak, setSpeak] = useState(true), [listen, setListen] = useState(false);
  return (
    <SettingsPage title="Voice" hint="Speech, hearing and the devices they use.">
      <SettingsSection>
        <SettingRow label="Speak replies"><Switch checked={speak} onChange={setSpeak} label="Speak replies" /></SettingRow>
        <SettingRow label="Listen on the microphone" hint="Voice mode: the agent listens and answers in turns."><Switch checked={listen} onChange={setListen} label="Listen on the microphone" /></SettingRow>
        <SettingRow label="Speaker"><select aria-label="Speaker"><option>System default</option><option>Desk speakers</option></select></SettingRow>
        <SettingRow label="Microphone"><select aria-label="Microphone"><option>System default</option><option>Desk microphone</option></select></SettingRow>
      </SettingsSection>
    </SettingsPage>
  );
}

export function AboutSettings() {
  return (
    <SettingsPage title="About" hint="The NexusUI app kit demo.">
      <SettingsSection>
        <SettingRow label="Version">demo</SettingRow>
        <SettingRow label="Connected to">Nothing: sample data only</SettingRow>
      </SettingsSection>
      <FeatureCards title="What is in the kit" hint="Each card is a part this demo uses." features={FEATURES} />
    </SettingsPage>
  );
}

export function ModelSettings() {
  const [chosen, setChosen] = useState('m1'), [temperature, setTemperature] = useState(0.7);
  return (
    <SettingsPage title="Models" hint="Which model answers, and how.">
      <SettingsSection title="Available models">
        {MODELS.map(m => <SettingRow key={m.id} label={m.name} hint={`${m.context} context · ${m.size}`}><Pill tone={m.where === 'Local' ? 'ok' : 'busy'}>{m.where}</Pill>
          <button type="button" className="nk-button" disabled={chosen === m.id} onClick={() => setChosen(m.id)}>{chosen === m.id ? 'In use' : 'Use'}</button></SettingRow>)}
      </SettingsSection>
      <SettingsSection title="Behaviour">
        <SettingRow label="Sampling temperature" hint="Higher is more varied."><label className="nk-slider"><input type="range" aria-label="Sampling temperature" min="0" max="1.5" step="0.05" value={temperature} onChange={e => setTemperature(+e.target.value)} /><output>{temperature.toFixed(2)}</output></label></SettingRow>
        <SettingRow label="Reply tokens"><input type="number" aria-label="Reply tokens" defaultValue={1024} /></SettingRow>
      </SettingsSection>
    </SettingsPage>
  );
}

export function ShortcutSettings() {
  return (
    <SettingsPage title="Keyboard" hint="Shortcuts in this app’s windows.">
      <SettingsSection>{SHORTCUTS.map(([what, keys]) => <SettingRow key={what} label={what}><kbd className="demo-kbd">{keys}</kbd></SettingRow>)}</SettingsSection>
    </SettingsPage>
  );
}
