  import { createRoot } from 'react-dom/client';
import App from './App';

// Container root element
const containerRoot = document.getElementById('_container-dev-root');
if (containerRoot) {
  const root = createRoot(containerRoot);
  root.render(<App />);
}