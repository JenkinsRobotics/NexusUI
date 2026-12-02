// The message box: one rounded field, the text on top, a line of controls under it. `left` starts under the text
// (an Add button, the access level); `right` ends with the round action button (send when there is text, otherwise
// the app's own, e.g. voice mode). Enter sends, Shift+Enter makes a new line.
import type { ReactNode } from 'react';
import { Icon } from '../app_shell/AppShell';
import './composer.css';

type Props = { value: string; onChange: (text: string) => void; onSend: () => void; placeholder?: string; disabled?: boolean; left?: ReactNode; right?: ReactNode; idle?: ReactNode };

export function Composer({ value, onChange, onSend, placeholder = 'Message…', disabled, left, right, idle }: Props) {
  const ready = value.trim() !== '' && !disabled;
  return (
    <form className="nk-composer" onSubmit={e => { e.preventDefault(); if (ready) onSend(); }}>
      <textarea aria-label={placeholder} placeholder={placeholder} value={value} rows={2} onChange={e => onChange(e.target.value)}
        onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) { e.preventDefault(); if (ready) onSend(); } }} />
      <div className="nk-composer-foot">
        <div className="nk-composer-left">{left}</div>
        <div className="nk-composer-right">{right}
          {value.trim() !== '' || !idle ? <button type="submit" className="nk-composer-round" aria-label="Send" disabled={!ready}><Icon name="arrow-right" /></button> : idle}
        </div>
      </div>
    </form>
  );
}

/** A plain icon button for the composer's foot. */
export function ComposerIcon({ icon, label, pressed, onClick }: { icon: string; label: string; pressed?: boolean; onClick?: () => void }) {
  return <button type="button" className="nk-composer-icon" aria-label={label} title={label} aria-pressed={pressed} onClick={onClick}><Icon name={icon} /></button>;
}
