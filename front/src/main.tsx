import './bootstrap';
import { createRoot } from 'react-dom/client';
import '@fontsource/pt-sans/latin-700.css';
import './styles/globals.css';
import './i18n';
import App from './App';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error('Root element not found');
}

createRoot(rootElement).render(<App />);
