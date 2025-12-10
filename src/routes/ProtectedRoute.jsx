// src/routes/ProtectedRoute.jsx
import { Navigate } from "react-router-dom";
import useAuthStore from "../store/authStore";

// Wrap any protected page with this component
const ProtectedRoute = ({ children }) => {
  const { isAuthenticated } = useAuthStore();

  // If not logged in, redirect to login
  if (!isAuthenticated) return <Navigate to="/login" replace />;

  return children;
};

export default ProtectedRoute;
