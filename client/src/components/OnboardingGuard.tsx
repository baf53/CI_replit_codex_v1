import React from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";

/** Forces users through onboarding until complete */
export default function OnboardingGuard() {
  const location = useLocation();
  
  // Get user data from localStorage (temporary approach)
  const userStr = localStorage.getItem("ci_user");
  const user = userStr ? JSON.parse(userStr) : null;
  
  if (!user) return <Navigate to="/signin" replace />;

  // allow the onboarding routes themselves
  if (location.pathname.startsWith("/onboarding")) return <Outlet />;

  // Check onboarding completion from localStorage
  const onboardingKey = `ci_onboarding_${user.id}`;
  const onboardingStr = localStorage.getItem(onboardingKey);
  const onboarding = onboardingStr ? JSON.parse(onboardingStr) : { complete: false };

  if (!onboarding.complete) {
    return <Navigate to="/onboarding/organization" replace />;
  }
  
  return <Outlet />;
}