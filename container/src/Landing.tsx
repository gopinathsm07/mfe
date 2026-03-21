import { useNavigate } from "react-router-dom";
import { Button } from "@mui/material";
function LandingPage() {
    const navigate = useNavigate();
    return (
        <div>

            <header className="App-header">Welcome to Container Landing Page</header>
            <Button
                variant="contained"
                onClick={() => navigate("/users")}
                sx={{ mt: 2 }}
            >
                User List
            </Button>

        </div>
    );
}

export default LandingPage;