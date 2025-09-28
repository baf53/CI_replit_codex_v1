import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function StepOrganization() {
  const [name, setName] = useState("");
  const [type, setType] = useState("");
  const [email, setEmail] = useState("");
  const nav = useNavigate();

  const canSave = name && type && email;

  const onSave = () => {
    // Get user and update checklist in localStorage (same pattern as Stepper/Checklist)
    const userStr = localStorage.getItem("ci_user");
    const user = userStr ? JSON.parse(userStr) : null;
    
    if (user) {
      const onboardingKey = `ci_onboarding_${user.id}`;
      const onboardingStr = localStorage.getItem(onboardingKey);
      
      let onboarding;
      try {
        onboarding = onboardingStr ? JSON.parse(onboardingStr) : null;
      } catch (e) {
        onboarding = null;
      }

      const defaultChecklist = {
        orgDetails: false,
        irsLetter: false,
        boardList: false,
        orgBudget: false,
        complianceOfficer: false,
        grantManager: false,
        termsAccepted: false,
      };

      const updatedOnboarding = {
        complete: onboarding?.complete || false,
        checklist: { 
          ...defaultChecklist, 
          ...(onboarding?.checklist || {}),
          orgDetails: true 
        }
      };

      localStorage.setItem(onboardingKey, JSON.stringify(updatedOnboarding));
    }

    nav("/onboarding/documents");
  };

  return (
    <div className="bg-white rounded-lg border p-6 shadow-sm">
      <h1 className="text-2xl font-bold text-gray-900 mb-2">Let's Get Started</h1>
      <p className="text-gray-600 mb-6">Tell us about your organization to begin the onboarding process.</p>

      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Organization Name *
          </label>
          <input 
            type="text"
            value={name} 
            onChange={(e) => setName(e.target.value)} 
            placeholder="Enter your organization name"
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
            data-testid="input-organization-name"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">
            Organization Type *
          </label>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <button 
              type="button"
              className={`p-3 text-left border rounded-lg transition-colors ${
                type === "501c3" 
                  ? "bg-teal-50 border-teal-200 text-teal-900" 
                  : "bg-white border-gray-200 text-gray-700 hover:bg-gray-50"
              }`}
              onClick={() => setType("501c3")}
              data-testid="chip-501c3"
            >
              501(c)(3) Nonprofit
            </button>
            <button 
              type="button"
              className={`p-3 text-left border rounded-lg transition-colors ${
                type === "cdc" 
                  ? "bg-teal-50 border-teal-200 text-teal-900" 
                  : "bg-white border-gray-200 text-gray-700 hover:bg-gray-50"
              }`}
              onClick={() => setType("cdc")}
              data-testid="chip-cdc"
            >
              Community Development Corporation
            </button>
            <button 
              type="button"
              className={`p-3 text-left border rounded-lg transition-colors ${
                type === "localgov" 
                  ? "bg-teal-50 border-teal-200 text-teal-900" 
                  : "bg-white border-gray-200 text-gray-700 hover:bg-gray-50"
              }`}
              onClick={() => setType("localgov")}
              data-testid="chip-localgov"
            >
              Local Government
            </button>
            <button 
              type="button"
              className={`p-3 text-left border rounded-lg transition-colors ${
                type === "faith" 
                  ? "bg-teal-50 border-teal-200 text-teal-900" 
                  : "bg-white border-gray-200 text-gray-700 hover:bg-gray-50"
              }`}
              onClick={() => setType("faith")}
              data-testid="chip-faith"
            >
              Faith-Based Organization
            </button>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Primary Contact Email *
          </label>
          <input 
            type="email"
            value={email} 
            onChange={(e) => setEmail(e.target.value)} 
            placeholder="contact@organization.org"
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
            data-testid="input-contact-email"
          />
        </div>
      </div>

      <hr className="my-6 border-gray-200" />
      
      <button 
        className={`w-full py-2 px-4 rounded-md font-medium transition-colors ${
          canSave
            ? "bg-teal-600 text-white hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-500"
            : "bg-gray-300 text-gray-500 cursor-not-allowed"
        }`}
        disabled={!canSave} 
        onClick={onSave}
        data-testid="button-save-continue"
      >
        Save & Continue
      </button>
    </div>
  );
}