import { lazy, Suspense } from 'react';
import {
  BrowserRouter,
  Routes,
  Route
} from 'react-router-dom';
import MarketingApp from './components/Marketing';

const MarketingLazy = lazy(() => import('./components/Marketing'));

export default function App() {

  return (
    <BrowserRouter>

      <Suspense fallback='Loading...'>
        <Routes>

          <Route path="/*" element={<MarketingApp />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}