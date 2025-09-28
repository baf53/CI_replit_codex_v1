import React from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";

/** Forces users through onboarding until complete */
export default function OnboardingGuard() {
  const location = useLocation();
  
  // Get user data from localStorage (temporary approach)
  const userStr = localStorage.getItem("ci_user");
  const user = userStr ? JSON.parse(userStr) : null;
  
  if (!user) return <Navigate to="/signin" replace />;

  // Check onboarding completion from localStorage
  const onboardingKey = `ci_onboarding_${user.id}`;
  const onboardingStr = localStorage.getItem(onboardingKey);
  const onboarding = onboardingStr ? JSON.parse(onboardingStr) : { complete: false };

  const isOnboardingRoute = location.pathname.startsWith("/onboarding");

  // If onboarding is complete but user is trying to access onboarding routes,
  // redirect them to the dashboard
  if (onboarding.complete && isOnboardingRoute) {
    return <Navigate to="/app/dashboard" replace />;
  }

  // If onboarding is not complete but user is trying to access non-onboarding routes,
  // redirect them to onboarding
  if (!onboarding.complete && !isOnboardingRoute) {
    return <Navigate to="/onboarding/organization" replace />;
  }

  // Allow access (either incomplete user on onboarding routes, or complete user on non-onboarding routes)
  return <Outlet />;
}