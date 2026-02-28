import { Navigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import ProtectedRoute from "./ProtectedRoute";

function RoleProtectedRoute({ children, allowedRoles }) {
  return (
    <ProtectedRoute>
      <Inner allowedRoles={allowedRoles}>{children}</Inner>
    </ProtectedRoute>
  );
}

function Inner({ children, allowedRoles }) {
  const { user } = useAuth();
  if (!allowedRoles.includes(user.role)) {
    return <Navigate to="/" replace />;
  }
  return children;
}

export default RoleProtectedRoute;

