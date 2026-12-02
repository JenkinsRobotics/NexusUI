import '@fontsource-variable/inter';
import '../../app_shell/nexus-theme.css';
import '../../app_shell/app-shell.css';
import './demo.css';
import { createRoot } from 'react-dom/client';
import { DemoApp } from './DemoApp';

// In a desktop window whose page draws under the macOS title bar, the shell leaves room for the window's buttons.
if (new URLSearchParams(location.search).get('titlebar') === 'inset') document.documentElement.classList.add('nx-inset');

createRoot(document.getElementById('root')!).render(<DemoApp />);
