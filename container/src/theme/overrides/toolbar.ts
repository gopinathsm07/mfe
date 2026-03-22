import type { Components, Theme } from "@mui/material/styles";

const toolbar: Components<Theme> = {
    MuiToolbar: {
        styleOverrides: {
            root: {
                minHeight: 20,
                "@media (min-width:600px)": {
                    minHeight: 48,
                },
            },
        },
    },
};

export default toolbar;
