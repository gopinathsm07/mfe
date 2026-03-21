import { BrowserRouter, Routes, Route } from "react-router-dom";
import MarketingAppLoader from "./modules/RulesEngineApp";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/*" element={<MarketingAppLoader />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;