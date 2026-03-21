import { createTheme } from '@mui/material/styles';
import type { Itheme } from './tokens';

export function buildMuiTheme(theme: Itheme) {
  return createTheme({
    palette: {
      primary: { main: theme.colors.primary },
      secondary: { main: theme.colors.secondary },
      background: { default: theme.colors.background, paper: theme.colors.surface },
      text: { primary: theme.colors.text },
      error: { main: theme.colors.error },
      warning: { main: theme.colors.warning },
      success: { main: theme.colors.success }
    },
    shape: { borderRadius: 4 },
    typography: { fontFamily: theme.fontFamily, fontSize: 12 }
  });
}
