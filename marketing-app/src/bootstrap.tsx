import React from "react";
import ReactDOM from "react-dom/client";
import { createMemoryHistory, createBrowserHistory } from "history";
import App from "./App";

let root: ReactDOM.Root | null = null;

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
      initialEntries: [initialPath || "/"],
    });

  // ✅ Child → Parent
  if (onNavigate) {
    history.listen(({ location }: { location: any }) => {
      onNavigate(location);
    });
  }

  // ✅ Prevent multiple roots  (important for HMR in development)
  if (!root) {
    root = ReactDOM.createRoot(el);
  }

  root.render(<App history={history} />);

  // ✅ Parent → Child
  return {
    onParentNavigate({ pathname: nextPathname }: { pathname: string }) {
      const { pathname } = history.location;

      if (pathname !== nextPathname) {
        history.push(nextPathname);
      }
    },
  };
};

//
// 🔹 Standalone mode
//
if (process.env.NODE_ENV === "development") {
  const devRoot = document.getElementById("_marketing-app");

  if (devRoot) {
    mount(devRoot, {
      defaultHistory: createBrowserHistory(),
    });
  }
}

export { mount };