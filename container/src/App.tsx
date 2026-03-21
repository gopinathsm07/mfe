import { lazy, Suspense } from 'react';
import {
  BrowserRouter,
  Routes,
  Route
} from 'react-router-dom';

const MarketingLazy = lazy(() => import('./modules/RulesEngineApp'));

export default function App() {

  return (
    <BrowserRouter>

      <Suspense fallback='Loading...'>
        <Routes>

          <Route path="/*" element={<MarketingLazy />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}