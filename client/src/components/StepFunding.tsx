import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function StepFunding() {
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

  const updateTermsAccepted = (accepted: boolean) => {
    if (!user || !onboardingKey) return;
    
    const newChecklist = { ...checklist, termsAccepted: accepted };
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
      <h1 className="text-2xl font-bold text-gray-900 mb-2">Funding Readiness</h1>
      <p className="text-gray-600 mb-6">Confirm you're ready for the grant selection process.</p>

      <div className="space-y-6">
        <div className="p-6 bg-blue-50 border border-blue-200 rounded-lg">
          <h3 className="text-lg font-semibold text-blue-900 mb-3">Terms & Conditions</h3>
          <div className="space-y-3 text-sm text-blue-800 mb-4">
            <p>By proceeding, you acknowledge that:</p>
            <ul className="list-disc list-inside space-y-1 ml-4">
              <li>All information provided is accurate and complete</li>
              <li>You agree to maintain compliance with grant requirements</li>
              <li>Your organization meets eligibility criteria for community development funding</li>
              <li>You consent to periodic reporting and monitoring as required</li>
            </ul>
          </div>
          
          <label className="flex items-start space-x-3 cursor-pointer">
            <input
              type="checkbox"
              checked={checklist.termsAccepted}
              onChange={(e) => updateTermsAccepted(e.target.checked)}
              className="mt-1 h-4 w-4 text-teal-600 focus:ring-teal-500 border-gray-300 rounded"
              data-testid="checkbox-terms-accepted"
            />
            <span className="text-sm font-medium text-blue-900">
              I accept the terms & conditions and confirm our information is accurate.
            </span>
          </label>
        </div>

        {checklist.termsAccepted && (
          <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <svg className="h-5 w-5 text-green-400" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="ml-3">
                <p className="text-sm font-medium text-green-800">
                  Terms accepted! You're ready to proceed to platform configuration.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      <hr className="my-6 border-gray-200" />
      
      <button 
        className={`w-full py-2 px-4 rounded-md font-medium transition-colors ${
          checklist.termsAccepted
            ? "bg-teal-600 text-white hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-500"
            : "bg-gray-300 text-gray-500 cursor-not-allowed"
        }`}
        disabled={!checklist.termsAccepted}
        onClick={() => nav("/onboarding/site")}
        data-testid="button-save-continue"
      >
        Save & Continue
      </button>
    </div>
  );
}