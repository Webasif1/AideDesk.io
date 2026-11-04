import { Navigate, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import FullPageLoader from "./FullPageLoader";

const ProtectedRoute = ({ children, roles }) => {
  const location = useLocation();
  const { isAuthenticated, role, authChecked } = useSelector(
    (state) => state.auth,
  );

  // Gate on the one-time session check, not the shared `loading` flag: that one
  // flips for every auth call (logout, resend verification, …) and would swap
  // the page for a loader mid-action. Before the check finishes we also must
  // not redirect, or a hard reload of a protected page bounces to /login.
  if (!authChecked) return <FullPageLoader />;

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  if (roles && roles.length && !roles.includes(role)) {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
};

export default ProtectedRoute;
