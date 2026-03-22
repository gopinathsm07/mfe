import React, { useEffect } from 'react';
import { ThemeProvider, createTheme, CssBaseline } from '@mui/material';
import styleConfigurator from './style-configurator';
import overrides from './overrides';
import { myTokens } from './tokens';
import type { Itheme } from './tokens';
import { buildMuiTheme } from './mui-theme';
import type { Components, Theme } from '@mui/material/styles';

interface Props {
  children: React.ReactNode;
  themeTokens?: Itheme;
  themeComponents?: Components<Theme>;
}

export default function AppThemeProvider({ children, themeTokens = myTokens, themeComponents }: Props) {
  useEffect(() => {
    styleConfigurator(themeTokens);
  }, [themeTokens]);
  const baseTheme = buildMuiTheme(themeTokens);
  const mergedTheme = createTheme({
    ...baseTheme,
    components: { ...baseTheme.components, ...overrides, ...themeComponents }
  });
  return (
    <ThemeProvider theme={mergedTheme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
}
