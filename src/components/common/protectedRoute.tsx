import { Navigate, useLocation } from "react-router-dom";
import auth from "../../services/authService";

type ProtectedRouteProps = {
  children: React.ReactNode;
};

const ProtectedRoute = ({ children }: ProtectedRouteProps) => {
  const user = auth.getCurrentUser();
  const location = useLocation();

  if (!user) {
    return (
      <Navigate to="/login" replace state={{ redirect: location.pathname }} />
    );
  }

  return <>{children}</>;
};

export default ProtectedRoute;
