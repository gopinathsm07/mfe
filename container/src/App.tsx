import { BrowserRouter, Routes, Route } from "react-router-dom";
import MarketingAppLoader from "./modules/RulesEngineApp";
import LandingPage from "./Landing";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/users/*" element={<MarketingAppLoader />} />
        <Route path="/*" element={<LandingPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;