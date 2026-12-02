// An on/off switch. The look is the shell's own (.nx-switch in app-shell.css).
export function Switch({ checked, onChange, label, disabled }: { checked: boolean; onChange: (on: boolean) => void; label: string; disabled?: boolean }) {
  return <button type="button" role="switch" className="nx-switch" aria-checked={checked} aria-label={label} disabled={disabled}
    onClick={e => { e.stopPropagation(); onChange(!checked); }} />;
}
