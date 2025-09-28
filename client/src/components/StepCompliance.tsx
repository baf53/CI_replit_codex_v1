import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function StepCompliance() {
  const nav = useNavigate();

  // Get user from localStorage
  const userStr = localStorage.getItem("ci_user");
  const user = userStr ? JSON.parse(userStr) : null;
  
  const onboardingKey = user ? `ci_onboarding_${user.id}` : null;

  // Default checklist structure
  const defaultChecklist = {
    orgDetails: false,
    irsLetter: false,
    boardList: false,
    orgBudget: false,
    complianceOfficer: false,
    grantManager: false,
    termsAccepted: false,
  };

  // Initialize state from localStorage
  const [checklist, setChecklist] = useState(() => {
    if (!onboardingKey) return defaultChecklist;
    
    try {
      const onboardingStr = localStorage.getItem(onboardingKey);
      const onboarding = onboardingStr ? JSON.parse(onboardingStr) : null;
      return { ...defaultChecklist, ...(onboarding?.checklist || {}) };
    } catch (e) {
      return defaultChecklist;
    }
  });

  const toggle = (key: keyof typeof defaultChecklist) => {
    if (!user || !onboardingKey) return;
    
    const newChecklist = { ...checklist, [key]: !checklist[key] };
    setChecklist(newChecklist);
    
    // Update localStorage
    const onboardingStr = localStorage.getItem(onboardingKey);
    let onboarding;
    try {
      onboarding = onboardingStr ? JSON.parse(onboardingStr) : null;
    } catch (e) {
      onboarding = null;
    }

    const updatedOnboarding = {
      complete: onboarding?.complete || false,
      checklist: newChecklist
    };
    
    localStorage.setItem(onboardingKey, JSON.stringify(updatedOnboarding));
  };

  return (
    <div className="bg-white rounded-lg border p-6 shadow-sm">
      <h1 className="text-2xl font-bold text-gray-900 mb-2">Compliance Setup</h1>
      <p className="text-gray-600 mb-6">Assign key personnel for compliance and grants.</p>

      <div className="space-y-4">
        <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
          <div>
            <label className="text-sm font-medium text-gray-900">Compliance Officer Contact</label>
            <p className="text-sm text-gray-600">Designated point person for regulatory compliance</p>
          </div>
          <button 
            className={`px-4 py-2 rounded-md font-medium transition-colors ${
              checklist.complianceOfficer 
                ? "bg-green-600 text-white" 
                : "bg-teal-600 text-white hover:bg-teal-700"
            }`}
            onClick={() => toggle("complianceOfficer")}
            data-testid="button-compliance-officer"
          >
            {checklist.complianceOfficer ? "Assigned ✓" : "Mark as Assigned"}
          </button>
        </div>

        <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
          <div>
            <label className="text-sm font-medium text-gray-900">Grant Manager</label>
            <p className="text-sm text-gray-600">Lead coordinator for grant applications and reporting</p>
          </div>
          <button 
            className={`px-4 py-2 rounded-md font-medium transition-colors ${
              checklist.grantManager 
                ? "bg-green-600 text-white" 
                : "bg-teal-600 text-white hover:bg-teal-700"
            }`}
            onClick={() => toggle("grantManager")}
            data-testid="button-grant-manager"
          >
            {checklist.grantManager ? "Assigned ✓" : "Mark as Assigned"}
          </button>
        </div>
      </div>

      <hr className="my-6 border-gray-200" />
      
      <button 
        className="w-full py-2 px-4 bg-teal-600 text-white rounded-md font-medium hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-500 transition-colors"
        onClick={() => nav("/onboarding/funding")}
        data-testid="button-save-continue"
      >
        Save & Continue
      </button>
    </div>
  );
}