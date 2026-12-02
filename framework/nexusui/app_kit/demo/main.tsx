import '@fontsource-variable/inter';
import '../../app_shell/nexus-theme.css';
import '../../app_shell/app-shell.css';
import './demo.css';
import { createRoot } from 'react-dom/client';
import { DemoApp } from './DemoApp';

createRoot(document.getElementById('root')!).render(<DemoApp />);
