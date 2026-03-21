import ReactDOM from 'react-dom/client';
import { createMemoryHistory, createBrowserHistory } from 'history';
import App from './App';

type MountOptions = {
  onNavigate?: (location: any) => void;
  defaultHistory?: any;
  initialPath?: string;
};

const mount = (el: HTMLElement, options: MountOptions = {}) => {
  const { onNavigate, defaultHistory, initialPath } = options;

  const history =
    defaultHistory ||
    createMemoryHistory({
      initialEntries: [initialPath || '/'],
    });

  // 🔹 Listen to navigation changes from child → parent
  if (onNavigate) {
    history.listen(onNavigate);
  }

  const root = ReactDOM.createRoot(el);
  root.render(<App history={history} />);

  // 🔹 Allow parent to control navigation
  return {
    onParentNavigate({ pathname: nextPathname }: { pathname: string }) {
      debugger;
      const { pathname } = history.location;

      if (pathname !== nextPathname) {
        history.push(nextPathname);
      }
    },
  };
};

//
// 🔹 Standalone mode (local development)
//
if (process.env.NODE_ENV === 'development') {

  const devRoot = document.getElementById('_marketing-app');

  if (devRoot) {
    mount(devRoot, {
      defaultHistory: createBrowserHistory(),
    });
  }
}

export { mount };