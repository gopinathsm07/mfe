import { AppBar, Toolbar, Box, Typography, Button } from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function Header() {
    const navigate = useNavigate();

    return (
        <AppBar
            position="sticky"
            sx={{
                backgroundColor: "#f5f5f5",
                boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
                color: "text.primary",
            }}
        >
            <Toolbar>
                {/* 🔹 Left: App Title */}
                <Box sx={{ display: "flex", alignItems: "center", gap: 2, flexGrow: 1 }}>
                    <Typography
                        variant="h6"
                        sx={{ fontWeight: 600, cursor: "pointer" }}
                        onClick={() => navigate("/")} // ✅ Navigate to home
                    >
                        Container App
                    </Typography>
                </Box>

                {/* 🔹 Right: Navigation */}
                <Button color="inherit" onClick={() => navigate("/")}>
                    Home
                </Button>

                <Button color="inherit" onClick={() => navigate("/workflow")}>
                    Workflow
                </Button>
            </Toolbar>
        </AppBar>
    );
}