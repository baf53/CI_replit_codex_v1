import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import ProtectedRoute from "./components/ProtectedRoute";
import OnboardingGuard from "./components/OnboardingGuard";

import SignIn from "./pages/SignIn";
import SignUp from "./pages/SignUp";
import Dashboard from "./pages/Dashboard";
import MapPage from "./pages/MapPage";
import ProjectPlanning from "./pages/ProjectPlanning";

import OnboardingLayout from "./components/OnboardingLayout";
import StepOrganization from "./components/StepOrganization";
import StepDocuments from "./components/StepDocuments";
import StepCompliance from "./components/StepCompliance";
import StepFunding from "./components/StepFunding";
import StepSitePrep from "./components/StepSitePrep";
import StepReview from "./components/StepReview";

import "./styles/base.css";

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <BrowserRouter>
          <Routes>
            {/* Landing: send Login clicks straight to sign-in */}
            <Route path="/" element={<Navigate to="/signin" replace />} />
            <Route path="/signin" element={<SignIn />} />
            <Route path="/signup" element={<SignUp />} />

            {/* Onboarding flow (accessible only when signed in) */}
            <Route element={<ProtectedRoute />}>
              <Route path="/onboarding" element={<OnboardingLayout />}>
                <Route index element={<Navigate to="organization" replace />} />
                <Route path="organization" element={<StepOrganization />} />
                <Route path="documents" element={<StepDocuments />} />
                <Route path="compliance" element={<StepCompliance />} />
                <Route path="funding" element={<StepFunding />} />
                <Route path="site" element={<StepSitePrep />} />
                <Route path="review" element={<StepReview />} />
              </Route>
            </Route>

            {/* App routes guarded by onboarding completion */}
            <Route element={<OnboardingGuard />}>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/map" element={<MapPage />} />
              <Route path="/project-planning/:siteId" element={<ProjectPlanning />} />
            </Route>

            <Route path="*" element={<Navigate to="/signin" replace />} />
          </Routes>
          <Toaster />
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
}
