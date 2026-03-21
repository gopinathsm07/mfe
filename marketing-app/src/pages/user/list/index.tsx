import { useSelector } from "react-redux";
import type { RootState } from "../../../store";

function UsersList() {
  const { user } = useSelector((state: RootState) => state?.user);
  return (
    <div>
      <h4>Logged In User: {user?.userName}</h4>
      <header className="App-header">Welcome to User List</header>
    </div>
  );
}

export default UsersList;
