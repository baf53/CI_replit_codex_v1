import React from "react";
import { NavLink } from "react-router-dom";

interface StepperProps {
  active: string;
}

export default function Stepper({ active }: StepperProps) {
  // Get user and onboarding data from localStorage (temporary approach)
  const userStr = localStorage.getItem("ci_user");
  const user = userStr ? JSON.parse(userStr) : null;
  
  const onboardingKey = user ? `ci_onboarding_${user.id}` : null;
  const onboardingStr = onboardingKey ? localStorage.getItem(onboardingKey) : null;
  
  // Parse onboarding data with fallback defaults
  let onboarding;
  try {
    onboarding = onboardingStr ? JSON.parse(onboardingStr) : null;
  } catch (e) {
    onboarding = null;
  }

  // Ensure we have proper default structure
  const defaultChecklist = {
    orgDetails: false,
    irsLetter: false,
    boardList: false,
    orgBudget: false,
    complianceOfficer: false,
    grantManager: false,
    termsAccepted: false,
  };

  const finalOnboarding = {
    complete: onboarding?.complete || false,
    checklist: { ...defaultChecklist, ...(onboarding?.checklist || {}) }
  };

  const c = finalOnboarding.checklist;

  const steps = [
    { id: "organization", title: "Organization Details", sub: "Basic organization information" },
    { id: "documents", title: "Documentation Upload", sub: "Required nonprofit documents" },
    { id: "compliance", title: "Compliance Setup", sub: "Assign key personnel" },
    { id: "funding", title: "Funding Readiness", sub: "Grant preparation checklist" },
    { id: "site", title: "Grant Site Prep", sub: "Platform configuration" },
    { id: "review", title: "Review & Confirm", sub: "Final verification" },
  ];

  const locked = (id: string) => {
    const order = steps.map(s => s.id);
    const idx = order.indexOf(id);
    const prev = order.slice(0, idx);
    // lock if any prior step is not satisfied
    const satisfied: Record<string, boolean> = {
      organization: c.orgDetails,
      documents: c.irsLetter && c.boardList && c.orgBudget,
      compliance: c.complianceOfficer && c.grantManager,
      funding: c.termsAccepted, // simple proxy for demo
      site: true,
      review: true,
    };
    return prev.some(p => !satisfied[p]);
  };

  return (
    <nav className="bg-white rounded-lg border p-6 shadow-sm">
      <h3 className="text-lg font-semibold text-gray-900 mb-6">Onboarding Steps</h3>
      <ul className="space-y-2">
        {steps.map((s, i) => {
          const isLocked = locked(s.id);
          const isDone = !isLocked && (
            (s.id === "organization" && c.orgDetails) ||
            (s.id === "documents" && c.irsLetter && c.boardList && c.orgBudget) ||
            (s.id === "compliance" && c.complianceOfficer && c.grantManager) ||
            (s.id === "funding" && c.termsAccepted) ||
            (s.id === "site" && false) ||
            (s.id === "review" && false)
          );

          return (
            <li key={s.id}>
              <NavLink 
                to={`/onboarding/${s.id}`} 
                onClick={(e) => isLocked && e.preventDefault()}
                className={({ isActive }) => `
                  flex items-center gap-3 p-3 rounded-lg transition-colors
                  ${isActive ? "bg-teal-50 border border-teal-200" : "hover:bg-gray-50"}
                  ${isLocked ? "opacity-50 cursor-not-allowed" : ""}
                  ${isDone ? "bg-green-50 border border-green-200" : ""}
                `}
              >
                <span className={`
                  w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium
                  ${active === s.id ? "bg-teal-600 text-white" : 
                    isDone ? "bg-green-600 text-white" : 
                    isLocked ? "bg-gray-300 text-gray-500" : "bg-gray-200 text-gray-700"}
                `}>
                  {isDone ? "✓" : i + 1}
                </span>
                <div className="flex-1 min-w-0">
                  <div className={`font-medium ${
                    active === s.id ? "text-teal-900" : 
                    isDone ? "text-green-900" : 
                    isLocked ? "text-gray-500" : "text-gray-900"
                  }`}>
                    {s.title}
                  </div>
                  <div className={`text-sm ${
                    active === s.id ? "text-teal-700" : 
                    isDone ? "text-green-700" : 
                    isLocked ? "text-gray-400" : "text-gray-600"
                  }`}>
                    {s.sub}
                  </div>
                </div>
                {isLocked && (
                  <span className="text-gray-400" title="Complete earlier steps first">🔒</span>
                )}
              </NavLink>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}