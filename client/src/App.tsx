import { Routes, Route, Navigate } from "react-router-dom";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import LandingPage from "@/pages/LandingPage";
import SignIn from "@/pages/SignIn";
import SignUp from "@/pages/SignUp";
import Dashboard from "@/pages/Dashboard";
import MapPage from "@/pages/MapPage";
import ProjectPlanning from "@/pages/ProjectPlanning";           // your app shell
import ProtectedRoute from "@/components/ProtectedRoute";
import OnboardingGuard from "@/components/OnboardingGuard";
import OnboardingLayout from "@/components/OnboardingLayout";
import StepOrganization from "@/components/StepOrganization";
import StepDocuments from "@/components/StepDocuments";
import StepCompliance from "@/components/StepCompliance";
import StepFunding from "@/components/StepFunding";
import StepSitePrep from "@/components/StepSitePrep";
import StepReview from "@/components/StepReview";

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/signin" element={<SignIn />} />
          <Route path="/signup" element={<SignUp />} />

          {/* everything under /app requires auth and onboarding */}
          <Route path="/app/*" element={<ProtectedRoute />}>
            <Route path="*" element={<OnboardingGuard />}>
              <Route path="dashboard" element={<Dashboard />} />
              <Route path="map" element={<MapPage />} />
              <Route path="project-planning/:siteId" element={<ProjectPlanning />} />
              <Route path="*" element={<Dashboard />} />
            </Route>
          </Route>

          {/* onboarding routes - protected and run through onboarding guard */}
          <Route path="/onboarding" element={<ProtectedRoute />}>
            <Route path="" element={<OnboardingGuard />}>
              <Route path="" element={<OnboardingLayout />}>
                <Route path="organization" element={<StepOrganization />} />
                <Route path="documents" element={<StepDocuments />} />
                <Route path="compliance" element={<StepCompliance />} />
                <Route path="funding" element={<StepFunding />} />
                <Route path="site" element={<StepSitePrep />} />
                <Route path="review" element={<StepReview />} />
              </Route>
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
