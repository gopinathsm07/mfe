import type { Components, Theme } from '@mui/material/styles';

const inputs: Components<Theme> = {
  MuiInputBase: {
    styleOverrides: {
      root: {
        border: 'none'
      },

      input: {
        '&::placeholder': {
          opacity: 0.7,
          color: 'gray'
        }
      },

      /* ✅ Textarea element only */
      inputMultiline: {
        resize: 'vertical'
      }
    }
  },

  MuiOutlinedInput: {
    styleOverrides: {
      input: {
        padding: 0
      },

      root: ({ theme, ownerState }) => ({
        padding: '6px 12px',

        '&:hover .MuiOutlinedInput-notchedOutline': {
          borderColor: theme.palette.primary.main
        },

        /* ✅ Textarea-only adjustments */
        ...(ownerState.multiline && {
          alignItems: 'flex-start',
          height: 'auto',
          padding: '6px 12px'
        }),

        /* Single-line heights remain untouched */
        ...(!ownerState.multiline && {
          ...(ownerState.size === 'small' && {
            height: '2.25rem'
          }),
          ...(ownerState.size === 'medium' && {
            height: '2.5rem'
          })
        })
      }),

      notchedOutline: ({ theme }) => ({
        border: `1px solid ${theme.palette.grey[500]}`
      })
    }
  }
};

export default inputs;
