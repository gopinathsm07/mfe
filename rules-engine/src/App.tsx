import { Suspense } from 'react';
import { unstable_HistoryRouter as HistoryRouter } from 'react-router-dom';

import AppRoutes from './routes';

import AppThemeProvider from './theme/AppThemeProvider';
import { myTokens } from './theme/tokens';
import CssBaseline from '@mui/material/CssBaseline';
import '../src/i18n';

import { persistor, store } from './store';
import { PersistGate } from 'redux-persist/integration/react';
import { Provider } from 'react-redux';

import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterMoment } from '@mui/x-date-pickers/AdapterMoment';
import { NotificationProvider } from './context/ToastProvider';

const App = ({ history }: { history: any }) => {
  return (
    <Suspense fallback={<div>Loading application...</div>}>
      <LocalizationProvider dateAdapter={AdapterMoment}>
        <Provider store={store}>
          <PersistGate loading={null} persistor={persistor}>
            <AppThemeProvider themeTokens={myTokens}>
              <CssBaseline />
              <NotificationProvider>
                <HistoryRouter history={history}>
                  <AppRoutes />
                </HistoryRouter>
              </NotificationProvider>
            </AppThemeProvider>
          </PersistGate>
        </Provider>
      </LocalizationProvider>
    </Suspense>
  );
};

export default App;