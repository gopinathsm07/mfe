import type { Components, Theme } from '@mui/material/styles';

const table: Components<Theme> = {
  /* ========================= */
  /* TABLE CONTAINER */
  /* ========================= */
  MuiTableContainer: {
    styleOverrides: {
      root: {
        border: '1px solid #e5e7eb',
        borderRadius: 4,
      },
    },
  },

  /* ========================= */
  /* TABLE */
  /* ========================= */
  MuiTable: {
    styleOverrides: {
      root: {
        borderCollapse: 'separate',
        borderSpacing: 0,
      },
    },
  },

  /* ========================= */
  /* HEADER */
  /* ========================= */
  MuiTableHead: {
    styleOverrides: {
      root: {
        backgroundColor: '#f8f9fa',
      },
    },
  },

  MuiTableCell: {
    styleOverrides: {
      head: {
        fontWeight: 600,
        fontSize: '0.75rem',
        lineHeight: '2.2 !important',
        padding: '4px 8px !important', 
        color: '#374151',
        borderBottom: '1px solid #e5e7eb',
        borderRight: '1px solid #e5e7eb',
        backgroundColor: '#f8f9fa !important',
      },

      body: {
        fontSize: '0.75rem',
        lineHeight: '1.2 !important',
        padding: '2px 8px !important',
        color: '#111827',
        borderBottom: '1px solid #e5e7eb',
        borderRight: '1px solid #e5e7eb',
        backgroundColor: '#ffffff',
      },
    },
  },

  /* ========================= */
  /* ROW */
  /* ========================= */
  MuiTableRow: {
    styleOverrides: {
      root: {
        minHeight: 28,  
        '&:hover': {
          backgroundColor: '#f9fafb',
        },
        '&:last-child td': {
          borderBottom: 'none',
        },
      },
    },
  },
};

export default table;