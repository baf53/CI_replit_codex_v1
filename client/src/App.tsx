import { Routes, Route, Navigate } from "react-router-dom";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import LandingPage from "@/pages/LandingPage";
import SignIn from "@/pages/SignIn";
import Dashboard from "@/pages/Dashboard";

// Simple auth check function
const isAuthenticated = () => !!localStorage.getItem("ci_token");

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/signin" element={<SignIn />} />
          
          {/* Example protected area */}
          <Route
            path="/app/*"
            element={isAuthenticated() ? <Dashboard /> : <Navigate to="/signin" replace />}
          />

          {/* Catch-all redirect */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
