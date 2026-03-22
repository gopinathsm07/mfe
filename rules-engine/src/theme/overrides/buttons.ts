import type { Components, Theme } from '@mui/material/styles';

const buttons: Components<Theme> = {
  MuiButton: {
    styleOverrides: {
      root: ({ theme }) => ({
        borderRadius: `${theme.shape.borderRadius})`,
        textTransform: 'none',
        fontWeight: 400,
        padding: '6px 16px'
      })
    }
  }
};
export default buttons;
