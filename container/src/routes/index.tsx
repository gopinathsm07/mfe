import { Routes, Route } from "react-router-dom";
import RulesEngineAppLoader from "../modules/RulesEngineApp";
import LandingPage from "../Landing";

function AppRoutes() {
    return (
        <Routes>
            <Route path="/workflow/*" element={<RulesEngineAppLoader />} />
            <Route path="/*" element={<LandingPage />} />
        </Routes>
    );
}

export default AppRoutes;