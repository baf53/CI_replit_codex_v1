import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function StepReview() {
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

  const [isComplete, setIsComplete] = useState(() => {
    if (!onboardingKey) return false;
    
    try {
      const onboardingStr = localStorage.getItem(onboardingKey);
      const onboarding = onboardingStr ? JSON.parse(onboardingStr) : null;
      return onboarding?.complete || false;
    } catch (e) {
      return false;
    }
  });

  // Check if all checklist items are complete
  const allDone = isComplete || Object.values(checklist).every(Boolean);

  useEffect(() => {
    if (allDone && onboardingKey) {
      // Mark onboarding as complete in localStorage
      const onboardingStr = localStorage.getItem(onboardingKey);
      let onboarding;
      try {
        onboarding = onboardingStr ? JSON.parse(onboardingStr) : null;
      } catch (e) {
        onboarding = null;
      }

      const updatedOnboarding = {
        complete: true,
        checklist: checklist
      };
      
      localStorage.setItem(onboardingKey, JSON.stringify(updatedOnboarding));
      setIsComplete(true);
    }
  }, [allDone, onboardingKey, checklist]);

  const completedSteps = Object.values(checklist).filter(Boolean).length;
  const totalSteps = Object.keys(checklist).length;

  const handleContinueToDashboard = () => {
    if (onboardingKey) {
      // Ensure onboarding is marked complete
      const updatedOnboarding = {
        complete: true,
        checklist: checklist
      };
      localStorage.setItem(onboardingKey, JSON.stringify(updatedOnboarding));
    }
    nav("/app/dashboard");
  };

  return (
    <div className="bg-white rounded-lg border p-6 shadow-sm">
      <h1 className="text-2xl font-bold text-gray-900 mb-2">Review & Confirm</h1>
      <p className="text-gray-600 mb-6">Great! You've completed all onboarding steps.</p>

      <div className="space-y-6">
        {/* Completion Status */}
        <div className="p-6 bg-green-50 border border-green-200 rounded-lg">
          <div className="flex items-start">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-green-400" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="ml-3">
              <h3 className="text-lg font-semibold text-green-800">Onboarding Complete!</h3>
              <p className="text-sm text-green-700 mt-1">
                You've successfully completed {completedSteps} of {totalSteps} onboarding steps. 
                Your organization is now ready to access the full Collective Impact platform.
              </p>
            </div>
          </div>
        </div>

        {/* Summary of Completed Steps */}
        <div className="p-6 bg-blue-50 border border-blue-200 rounded-lg">
          <h3 className="text-lg font-semibold text-blue-900 mb-4">What You've Completed</h3>
          <div className="space-y-2 text-sm text-blue-800">
            <div className="flex items-center">
              <svg className="h-4 w-4 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              Organization details and contact information
            </div>
            <div className="flex items-center">
              <svg className="h-4 w-4 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              Required documents uploaded and verified
            </div>
            <div className="flex items-center">
              <svg className="h-4 w-4 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              Key personnel roles assigned
            </div>
            <div className="flex items-center">
              <svg className="h-4 w-4 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              Terms and conditions accepted
            </div>
          </div>
        </div>

        {/* Next Steps */}
        <div className="p-6 bg-teal-50 border border-teal-200 rounded-lg">
          <h3 className="text-lg font-semibold text-teal-900 mb-3">Ready for Your Dashboard</h3>
          <p className="text-sm text-teal-800 mb-3">
            Your dashboard includes AI-powered grant recommendations, site selection tools, 
            and comprehensive project management features tailored to your organization.
          </p>
          <ul className="text-sm text-teal-700 space-y-1">
            <li>• Personalized funding opportunities</li>
            <li>• Interactive site selection maps</li>
            <li>• Compliance tracking and reporting</li>
            <li>• Community partner connections</li>
          </ul>
        </div>
      </div>

      <hr className="my-6 border-gray-200" />
      
      <button 
        className="w-full py-3 px-4 bg-teal-600 text-white rounded-md font-medium hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-500 transition-colors text-lg"
        onClick={handleContinueToDashboard}
        data-testid="button-continue-dashboard"
      >
        Continue to Dashboard
      </button>
    </div>
  );
}