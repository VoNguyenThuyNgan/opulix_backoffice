import { useSelector } from "react-redux";
import { Navigate, useLocation } from "react-router-dom";

const PrivateRoute = ({ children }) => {
  const user = useSelector((state) => state.auth.user);
  const token = useSelector((state) => state.auth.token);
  const location = useLocation();

  // Nếu user chưa có, thử khôi phục từ localStorage (fallback tạm thời)
  const storedUser = localStorage.getItem("user");
  const storedToken = localStorage.getItem("token");

  const isAuthenticated =
    (user && token) ||
    (storedUser &&
      storedToken &&
      storedUser !== "undefined" &&
      storedToken !== "undefined");

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
};

export default PrivateRoute;
