import { useRef, useEffect } from 'react';
import { mount } from 'RulesEngine/RulesEngineApp';
import { useNavigate, useLocation } from 'react-router-dom';

export default function MarketingApp() {
  const ref = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const location = useLocation();

  const onParentNavigateRef = useRef<any>(null);

  // ✅ Mount ONLY once
  useEffect(() => {
    if (!ref.current) return;

    const { onParentNavigate } = mount(ref.current, {
      initialPath: location.pathname,
      onNavigate: ({ pathname: nextPathname }: any) => {
        if (location.pathname !== nextPathname) {
          navigate(nextPathname);
        }
      },
    });

    onParentNavigateRef.current = onParentNavigate;
  }, []); // 🚨 MUST be empty

  // ✅ Sync navigation separately
  useEffect(() => {
    if (onParentNavigateRef.current) {
      onParentNavigateRef.current({
        pathname: location.pathname,
      });
    }
  }, [location]);

  return <div ref={ref} />;
}