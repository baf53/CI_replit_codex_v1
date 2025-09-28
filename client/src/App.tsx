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
import OnboardingLayout from "@/components/OnboardingLayout";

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
          <Route path="/onboarding" element={<ProtectedRoute />}>
            <Route path="" element={<OnboardingLayout />}>
              <Route path="organization" element={
                <div className="bg-white rounded-lg border p-6 shadow-sm">
                  <h2 className="text-xl font-semibold mb-4">Organization Details</h2>
                  <p className="text-gray-600 mb-6">Tell us about your organization to help us customize your experience.</p>
                  <div className="space-y-4">
                    <div className="p-4 bg-blue-50 border border-blue-200 rounded">
                      <h3 className="font-medium text-blue-900">Step 1 of 6</h3>
                      <p className="text-sm text-blue-700 mt-1">Complete your organization profile to unlock additional onboarding steps.</p>
                    </div>
                  </div>
                </div>
              } />
              <Route path="documents" element={
                <div className="bg-white rounded-lg border p-6 shadow-sm">
                  <h2 className="text-xl font-semibold mb-4">Required Documents</h2>
                  <p className="text-gray-600 mb-6">Upload the following documents to verify your nonprofit status.</p>
                  <div className="space-y-4">
                    <div className="p-4 bg-blue-50 border border-blue-200 rounded">
                      <h3 className="font-medium text-blue-900">Step 2 of 6</h3>
                      <p className="text-sm text-blue-700 mt-1">IRS letter, board list, and budget documents are required.</p>
                    </div>
                  </div>
                </div>
              } />
              <Route path="compliance" element={
                <div className="bg-white rounded-lg border p-6 shadow-sm">
                  <h2 className="text-xl font-semibold mb-4">Key Personnel</h2>
                  <p className="text-gray-600 mb-6">Designate compliance officer and grant manager contacts.</p>
                  <div className="space-y-4">
                    <div className="p-4 bg-blue-50 border border-blue-200 rounded">
                      <h3 className="font-medium text-blue-900">Step 3 of 6</h3>
                      <p className="text-sm text-blue-700 mt-1">Compliance roles are essential for grant management.</p>
                    </div>
                  </div>
                </div>
              } />
              <Route path="funding" element={
                <div className="bg-white rounded-lg border p-6 shadow-sm">
                  <h2 className="text-xl font-semibold mb-4">Terms & Conditions</h2>
                  <p className="text-gray-600 mb-6">Accept the platform terms to access funding opportunities.</p>
                  <div className="space-y-4">
                    <div className="p-4 bg-blue-50 border border-blue-200 rounded">
                      <h3 className="font-medium text-blue-900">Step 4 of 6</h3>
                      <p className="text-sm text-blue-700 mt-1">Review and accept terms to continue.</p>
                    </div>
                  </div>
                </div>
              } />
              <Route path="site" element={
                <div className="bg-white rounded-lg border p-6 shadow-sm">
                  <h2 className="text-xl font-semibold mb-4">Platform Configuration</h2>
                  <p className="text-gray-600 mb-6">Set up your preferences and notification settings.</p>
                  <div className="space-y-4">
                    <div className="p-4 bg-blue-50 border border-blue-200 rounded">
                      <h3 className="font-medium text-blue-900">Step 5 of 6</h3>
                      <p className="text-sm text-blue-700 mt-1">Customize your experience on the platform.</p>
                    </div>
                  </div>
                </div>
              } />
              <Route path="review" element={
                <div className="bg-white rounded-lg border p-6 shadow-sm">
                  <h2 className="text-xl font-semibold mb-4">Final Review</h2>
                  <p className="text-gray-600 mb-6">Review all your information before completing onboarding.</p>
                  <div className="space-y-4">
                    <div className="p-4 bg-green-50 border border-green-200 rounded">
                      <h3 className="font-medium text-green-900">Step 6 of 6</h3>
                      <p className="text-sm text-green-700 mt-1">Almost done! Complete the checklist to unlock your dashboard.</p>
                    </div>
                  </div>
                </div>
              } />
            </Route>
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
