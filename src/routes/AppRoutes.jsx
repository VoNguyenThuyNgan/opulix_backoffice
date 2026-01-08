import { Navigate, Route, Routes } from "react-router-dom";
import Layout from "../components/Layout/Layout";
import PrivateRoute from "../components/Layout/PrivateRoute/PrivateRoute";
import LoginPage from "../features/auth/pages/LoginPage/LoginPage";
import Dashboard from "../features/Dashboard/Dashboard";
import HotelList from "../features/Hotels/HotelList";
import RoomList from "../features/Rooms/RoomList";

const AppRoutes = () => {
  return (
    <Routes>
      {/* Public route */}
      <Route path="/login" element={<LoginPage />} />

      {/* Protected routes under layout */}
      <Route
        path="/"
        element={
          <PrivateRoute>
            <Layout />
          </PrivateRoute>
        }
      >
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="hotels" element={<HotelList />} />
        <Route path="rooms" element={<RoomList />} />
      </Route>

      {/* Catch all: redirect unknown paths */}
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
};

export default AppRoutes;
