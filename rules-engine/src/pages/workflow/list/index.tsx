import { useNavigate } from "react-router-dom";
import { Button } from "@mui/material";

function UsersList() {

  const navigate = useNavigate();

  return (
    <div>

      <header className="App-header">Welcome to Workflow List</header>

      <Button
        variant="contained"
        onClick={() => navigate("/workflow/add-workflow")}
        sx={{ mt: 2 }}
      >
        Add Workflow
      </Button>

    </div>
  );
}

export default UsersList;