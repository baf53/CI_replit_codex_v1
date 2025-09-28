import React from "react";
import { Outlet, useLocation } from "react-router-dom";
import Stepper from "./Stepper";
import Checklist from "./Checklist";

export default function OnboardingLayout() {
  const loc = useLocation();
  const active = loc.pathname.split("/").pop() || "";

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome to Collective Impact</h1>
          <p className="text-gray-600">Let's get your organization set up to start making an impact</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div>
            <Stepper active={active} />
          </div>
          <main className="lg:col-span-2">
            <Outlet />
          </main>
          <div>
            <Checklist />
          </div>
        </div>
      </div>
    </div>
  );
}