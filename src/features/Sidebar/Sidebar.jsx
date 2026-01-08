import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router";
import { logout } from "../auth/authSlice";
import "./Sidebar.css";

const Sidebar = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  const avatarUrl = user ? "https://i.pravatar.cc/40" : "";

  return (
    <div className="sidebar">
      <div className="sidebar-logo">Opulix Admin</div>
      <div className="sidebar-user">
        {user && (
          <>
            <img src={avatarUrl} alt="avatar" className="sidebar-avatar" />
            <div className="sidebar-username">{user.username}</div>
          </>
        )}
      </div>
      <div className="sidebar-section">
        <h3 className="sidebar-title">MAIN</h3>
        <ul>
          <li onClick={() => navigate("/dashboard")}>Dashboard</li>
        </ul>
      </div>

      <div className="sidebar-section">
        <h3 className="sidebar-title">LISTS</h3>
        <ul>
          <li>User</li>
          <li onClick={() => navigate("/hotels")}>Hotels</li>
          <li onClick={() => navigate("/rooms")}>Rooms</li>
          <li>Transactions</li>
        </ul>
      </div>

      <div className="sidebar-section">
        <h3 className="sidebar-title">USER</h3>
        <ul>
          <li onClick={handleLogout}>Logout</li>
        </ul>
      </div>
    </div>
  );
};

export default Sidebar;
