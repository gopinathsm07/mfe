import { useNavigate } from "react-router-dom";
import { Button } from "@mui/material";

function UsersList() {

  const navigate = useNavigate();

  return (
    <div>

      <header className="App-header">Welcome to User List</header>

      <Button
        variant="contained"
        onClick={() => navigate("/users/add-user")}
        sx={{ mt: 2 }}
      >
        Add User
      </Button>

    </div>
  );
}

export default UsersList;