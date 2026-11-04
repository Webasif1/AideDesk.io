import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";
import FullPageLoader from "../../../components/ui/FullPageLoader";

const PublicRoute = ({ children }) => {
  const { user, authChecked } = useSelector((state) => state.auth);

  // See ProtectedRoute: wait only for the initial session check.
  if (!authChecked) return <FullPageLoader />;

  // If user is logged in, redirect to dashboard
  if (user) {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
};

export default PublicRoute;
