import { createRoot } from 'react-dom/client';
import App from './App';

let rootMap = new WeakMap<HTMLElement, any>();

const mount = (el: HTMLElement) => {
  let root = rootMap.get(el);

  if (!root) {
    root = createRoot(el);
    rootMap.set(el, root);
  }

  root.render(<App />);
};

export { mount };