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
import Checklist from "@/components/Checklist";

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
            <Route path="organization" element={
              <div className="min-h-screen bg-gray-50 py-8">
                <div className="max-w-4xl mx-auto px-6">
                  <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome to Collective Impact</h1>
                    <p className="text-gray-600">Let's get your organization set up to start making an impact</p>
                  </div>
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2">
                      <div className="bg-white rounded-lg border p-6 shadow-sm">
                        <h2 className="text-xl font-semibold mb-4">Organization Setup</h2>
                        <p className="text-gray-600 mb-4">Complete the checklist on the right to unlock your dashboard and start accessing grants, funding opportunities, and community development tools.</p>
                        <div className="space-y-4">
                          <div className="p-4 bg-blue-50 border border-blue-200 rounded">
                            <h3 className="font-medium text-blue-900">Getting Started</h3>
                            <p className="text-sm text-blue-700 mt-1">Your onboarding checklist will help ensure you have everything needed to maximize your impact on the platform.</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div>
                      <Checklist />
                    </div>
                  </div>
                </div>
              </div>
            } />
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
