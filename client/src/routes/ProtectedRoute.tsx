import { Navigate, useLocation } from "react-router-dom";

// Simple authentication check using localStorage
const isAuthenticated = () => !!localStorage.getItem("ci_token");

export default function ProtectedRoute({ children }: { children: JSX.Element }) {
  const location = useLocation();
  
  if (!isAuthenticated()) {
    return <Navigate to="/signin" replace state={{ from: location }} />;
  }
  
  return children;
}