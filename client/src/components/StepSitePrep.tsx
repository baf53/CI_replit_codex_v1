import React from "react";
import { useNavigate } from "react-router-dom";

export default function StepSitePrep() {
  const nav = useNavigate();

  return (
    <div className="bg-white rounded-lg border p-6 shadow-sm">
      <h1 className="text-2xl font-bold text-gray-900 mb-2">Grant Site Prep</h1>
      <p className="text-gray-600 mb-6">Next, you'll select a development site and see eligible funding.</p>

      <div className="space-y-6">
        <div className="p-6 bg-amber-50 border border-amber-200 rounded-lg">
          <div className="flex items-start">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-amber-400 mt-0.5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="ml-3">
              <h3 className="text-sm font-medium text-amber-800">Site Selection Coming Next</h3>
              <div className="mt-2 text-sm text-amber-700">
                <p>Map access is locked until you complete onboarding. Once finished, you'll be able to:</p>
                <ul className="list-disc list-inside mt-2 space-y-1">
                  <li>Browse available development sites in your area</li>
                  <li>View site-specific funding opportunities</li>
                  <li>Access zoning and compliance information</li>
                  <li>Connect with local partners and contractors</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="p-6 bg-blue-50 border border-blue-200 rounded-lg">
          <h3 className="text-lg font-semibold text-blue-900 mb-3">What's Next</h3>
          <div className="space-y-3 text-sm text-blue-800">
            <div className="flex items-start">
              <div className="flex-shrink-0 mt-0.5">
                <div className="h-2 w-2 bg-blue-400 rounded-full"></div>
              </div>
              <div className="ml-3">
                <p><strong>Site Selection:</strong> Choose from available community development sites</p>
              </div>
            </div>
            <div className="flex items-start">
              <div className="flex-shrink-0 mt-0.5">
                <div className="h-2 w-2 bg-blue-400 rounded-full"></div>
              </div>
              <div className="ml-3">
                <p><strong>Funding Matching:</strong> View grants and funding specific to your selected site</p>
              </div>
            </div>
            <div className="flex items-start">
              <div className="flex-shrink-0 mt-0.5">
                <div className="h-2 w-2 bg-blue-400 rounded-full"></div>
              </div>
              <div className="ml-3">
                <p><strong>Project Planning:</strong> Access tools for compliance, timelines, and reporting</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <hr className="my-6 border-gray-200" />
      
      <button 
        className="w-full py-2 px-4 bg-teal-600 text-white rounded-md font-medium hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-500 transition-colors"
        onClick={() => nav("/onboarding/review")}
        data-testid="button-save-continue"
      >
        Save & Continue
      </button>
    </div>
  );
}