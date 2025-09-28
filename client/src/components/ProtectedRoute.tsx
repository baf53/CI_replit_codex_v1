import React from "react";
import { Navigate, Outlet } from "react-router-dom";

/** Blocks unauthenticated users */
export default function ProtectedRoute() {
  // Temporarily use localStorage directly instead of AuthContext
  const user = localStorage.getItem("ci_user");
  if (!user) return <Navigate to="/signin" replace />;
  return <Outlet />;
}