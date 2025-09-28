import { Routes, Route, Navigate } from "react-router-dom";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import LandingPage from "@/pages/LandingPage";
import SignIn from "@/pages/SignIn";
import Dashboard from "@/pages/Dashboard";           // your app shell
import ProtectedRoute from "@/components/ProtectedRoute";
import OnboardingGuard from "@/components/OnboardingGuard";

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/signin" element={<SignIn />} />

          {/* everything under /app requires auth and onboarding */}
          <Route path="/app/*" element={<ProtectedRoute />}>
            <Route path="*" element={<OnboardingGuard />}>
              <Route path="*" element={<Dashboard />} />
            </Route>
          </Route>

          {/* onboarding routes - protected but bypass onboarding guard */}
          <Route path="/onboarding/*" element={<ProtectedRoute />}>
            <Route path="organization" element={<div className="p-6"><h1 className="text-2xl font-bold">Organization Setup</h1><p>Onboarding page - coming soon!</p></div>} />
          </Route>

          {/* optional: ensure /app goes to the main dashboard route */}
          <Route path="/app" element={<Navigate to="/app/dashboard" replace />} />

          {/* catch-all */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}
