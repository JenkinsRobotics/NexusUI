// A settings page: one topic, a title and a line about it, then sections of flat rows. A row has its name and its
// explanation on the left and one control on the right. No cards.
import type { ReactNode } from 'react';
import './settings.css';

export function SettingsPage({ title, hint, actions, children }: { title: string; hint?: string; actions?: ReactNode; children: ReactNode }) {
  return (
    <div className="nk-settings">
      <header><div><h2>{title}</h2>{hint ? <p>{hint}</p> : null}</div>{actions ? <div className="nk-settings-actions">{actions}</div> : null}</header>
      {children}
    </div>
  );
}

export function SettingsSection({ title, children }: { title?: string; children: ReactNode }) {
  return <section className="nk-settings-section">{title ? <h3>{title}</h3> : null}{children}</section>;
}

/** `children` is the control (a Switch, a select, an input, a button) or a value in words. */
export function SettingRow({ label, hint, children }: { label: string; hint?: string; children?: ReactNode }) {
  return <div className="nk-setting"><div><b>{label}</b>{hint ? <small>{hint}</small> : null}</div>{children !== undefined ? <div className="nk-setting-control">{children}</div> : null}</div>;
}
