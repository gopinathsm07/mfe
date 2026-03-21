import { createRoot } from 'react-dom/client';
import App from './App';

// Standalone development mode
if (process.env.NODE_ENV === 'development') {
  const devRoot = document.getElementById('_container-dev-root');

  if (devRoot) {
    const root = createRoot(devRoot);
    root.render(<App />);
  }
}