import { useEffect, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";


import { mount } from "RulesEngine/RulesEngineApp";

export default function RulesEngineAppLoader() {
  const ref = useRef<HTMLDivElement>(null);

  const navigate = useNavigate();
  const location = useLocation();

  const onParentNavigateRef = useRef<any>(null);
  const locationRef = useRef(location);

  // ✅ Keep latest location (fix stale closure)
  useEffect(() => {
    locationRef.current = location;
  }, [location]);

  // ✅ Mount ONLY ONCE
  useEffect(() => {
    const { onParentNavigate } = mount(ref.current!, {
      initialPath: location.pathname,

      // ✅ Child → Parent sync
      onNavigate: ({ pathname: nextPathname }: { pathname: string }) => {
        const currentPath = locationRef.current.pathname;

        if (currentPath !== nextPathname) {
          navigate(nextPathname);
        }
      },
    });

    onParentNavigateRef.current = onParentNavigate;
  }, []);

  // ✅ Parent → Child sync
  useEffect(() => {
    onParentNavigateRef.current?.({
      pathname: location.pathname,
    });
  }, [location]);

  return <div ref={ref} />;
}