import { Suspense } from "react";
import { BrowserRouter } from "react-router-dom";
import AppRoutes from "./routes";

import AppThemeProvider from "./theme/AppThemeProvider";
import { myTokens } from "./theme/tokens";
import CssBaseline from "@mui/material/CssBaseline";

import MasterLayout from "./pages/layout/MasterLayout";

function App() {
  return (
    <Suspense fallback={<div>Loading application...</div>}>
      <AppThemeProvider themeTokens={myTokens}>
        <CssBaseline />
        <BrowserRouter>
          <MasterLayout>
            <AppRoutes />
          </MasterLayout>
        </BrowserRouter>
      </AppThemeProvider>
    </Suspense>
  );
}

export default App;