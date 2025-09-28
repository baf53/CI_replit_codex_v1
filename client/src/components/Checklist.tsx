import React from "react";

interface ChecklistProps {
  showCta?: boolean;
}

export default function Checklist({ showCta = true }: ChecklistProps) {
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
  const items = [
    { key: "irsLetter", label: "Upload IRS 501(c)(3) letter" },
    { key: "boardList", label: "Add board member list" },
    { key: "orgBudget", label: "Upload organizational budget" },
    { key: "complianceOfficer", label: "Assign compliance officer contact" },
    { key: "grantManager", label: "Add grant manager" },
    { key: "termsAccepted", label: "Accept terms & conditions" },
  ];

  const total = items.length + 1; // + orgDetails captured in step 1
  const doneCount =
    (c.orgDetails ? 1 : 0) + items.reduce((acc, it) => acc + (c[it.key] ? 1 : 0), 0);
  const pct = Math.round((doneCount / total) * 100);

  const setComplete = (complete: boolean) => {
    if (!user || !onboardingKey) return;
    const updatedOnboarding = { ...finalOnboarding, complete };
    localStorage.setItem(onboardingKey, JSON.stringify(updatedOnboarding));
    // Trigger page refresh to update guards
    window.location.href = "/app/dashboard";
  };

  return (
    <aside className="bg-white rounded-lg border p-6 shadow-sm">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Onboarding Progress</h3>
      
      <div className="mb-6">
        <div className="bg-gray-200 rounded-full h-2 mb-2">
          <div 
            className="bg-teal-600 h-2 rounded-full transition-all duration-300" 
            style={{ width: `${pct}%` }} 
          />
        </div>
        <div className="text-sm text-gray-600">
          {doneCount} of {total} steps completed — {pct}%
        </div>
      </div>

      <ul className="space-y-3 mb-6">
        <li className={`flex items-center gap-3 ${c.orgDetails ? "text-green-700" : "text-gray-600"}`}>
          <input 
            type="checkbox" 
            readOnly 
            checked={!!c.orgDetails}
            className="h-4 w-4 text-teal-600 rounded border-gray-300"
          />
          <span className={c.orgDetails ? "line-through" : ""}>Organization details</span>
        </li>
        {items.map((it) => (
          <li key={it.key} className={`flex items-center gap-3 ${c[it.key] ? "text-green-700" : "text-gray-600"}`}>
            <input 
              type="checkbox" 
              readOnly 
              checked={!!c[it.key]}
              className="h-4 w-4 text-teal-600 rounded border-gray-300"
            />
            <span className={c[it.key] ? "line-through" : ""}>{it.label}</span>
          </li>
        ))}
      </ul>

      {showCta && (
        <button
          className={`w-full py-2 px-4 rounded font-medium transition-colors ${
            pct < 100 
              ? "bg-gray-300 text-gray-500 cursor-not-allowed" 
              : "bg-teal-600 text-white hover:bg-teal-700"
          }`}
          disabled={pct < 100}
          onClick={() => setComplete(true)}
          title={pct < 100 ? "Complete all onboarding steps to unlock the app" : "Unlock app"}
        >
          {pct < 100 ? "Complete all steps" : "Continue to Dashboard"}
        </button>
      )}

      {pct < 100 && (
        <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded text-sm text-yellow-800">
          ⚠️ Complete all onboarding steps to unlock the map and dashboard features.
        </div>
      )}
    </aside>
  );
}