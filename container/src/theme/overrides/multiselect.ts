import type { Components, Theme } from '@mui/material/styles';

const multiselect: Components<Theme> = {
    MuiSelect: {
        styleOverrides: {
            select: {
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',

                // Placeholder text (renderValue)
                '& .MuiTypography-root': {
                    opacity: 0.7,
                    color: 'gray'
                }
            },
            icon: {
                right: 8
            }
        }
    },

    MuiMenuItem: {
        styleOverrides: {
            root: ({ theme }) => ({
                paddingTop: 8,
                paddingBottom: 8,
                gap: '0.5rem',

                '&.Mui-selected': {
                    backgroundColor: theme.palette.action.selected
                },

                '&.Mui-selected:hover': {
                    backgroundColor: theme.palette.action.hover
                }
            })
        }
    },

    MuiCheckbox: {
        styleOverrides: {
            root: {
                padding: 0
            }
        }
    }
};

export default multiselect;
