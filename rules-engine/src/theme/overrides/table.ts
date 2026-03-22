import type { Components, Theme } from '@mui/material/styles';

const table: Components<Theme> = {
  MuiTableCell: { styleOverrides: { root: { padding: '8px 12px' } } }
};
export default table;
