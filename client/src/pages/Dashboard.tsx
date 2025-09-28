import React from "react";
import { MapPin, DollarSign, Users, FileText, TrendingUp, Calendar, Bell } from "lucide-react";

export default function Dashboard() {
  // Get user data from localStorage
  const userStr = localStorage.getItem("ci_user");
  const user = userStr ? JSON.parse(userStr) : null;
  
  const userName = user?.organization || "Your Organization";
  const userEmail = user?.email || "";

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-900" data-testid="text-welcome">
                Welcome to Collective Impact
              </h1>
              <p className="text-gray-600 mt-1" data-testid="text-subtitle">
                Your comprehensive platform for community development, funding strategy, and impact tracking.
              </p>
            </div>
            <div className="flex items-center space-x-4">
              <Bell className="h-6 w-6 text-gray-400" />
              <div className="text-right">
                <p className="text-sm font-medium text-gray-900" data-testid="text-username">{userName}</p>
                <p className="text-xs text-gray-500" data-testid="text-user-email">{userEmail}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg border p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <DollarSign className="h-8 w-8 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">Available Grants</p>
                <p className="text-2xl font-bold text-gray-900" data-testid="text-grants-count">24</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg border p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <MapPin className="h-8 w-8 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">Active Sites</p>
                <p className="text-2xl font-bold text-gray-900" data-testid="text-sites-count">3</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg border p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <Users className="h-8 w-8 text-teal-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">Partner Orgs</p>
                <p className="text-2xl font-bold text-gray-900" data-testid="text-partners-count">12</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg border p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <TrendingUp className="h-8 w-8 text-purple-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">Impact Score</p>
                <p className="text-2xl font-bold text-gray-900" data-testid="text-impact-score">92</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* AI Recommendations */}
          <div className="bg-white rounded-lg border">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900" data-testid="text-recommendations-title">
                Today's Recommendations
              </h2>
              <p className="text-sm text-gray-600 mt-1">AI-powered insights for your organization</p>
            </div>
            <div className="p-6 space-y-4" data-testid="section-recommendations">
              <div className="flex items-start space-x-3 p-4 bg-green-50 border border-green-200 rounded-lg">
                <DollarSign className="h-5 w-5 text-green-600 mt-0.5" />
                <div>
                  <h3 className="font-medium text-green-900" data-testid="text-grant-recommendation">New Grant Opportunity</h3>
                  <p className="text-sm text-green-700 mt-1">
                    HUD Community Development Block Grant - $2.5M available for affordable housing projects. 
                    Application deadline: March 15th.
                  </p>
                  <button className="text-sm font-medium text-green-600 hover:text-green-500 mt-2" data-testid="button-view-grant">
                    View Details →
                  </button>
                </div>
              </div>

              <div className="flex items-start space-x-3 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <Users className="h-5 w-5 text-blue-600 mt-0.5" />
                <div>
                  <h3 className="font-medium text-blue-900" data-testid="text-training-recommendation">Training Opportunity</h3>
                  <p className="text-sm text-blue-700 mt-1">
                    "Grant Writing for Community Development" workshop - Free virtual session next Tuesday.
                  </p>
                  <button className="text-sm font-medium text-blue-600 hover:text-blue-500 mt-2" data-testid="button-view-training">
                    Register Now →
                  </button>
                </div>
              </div>

              <div className="flex items-start space-x-3 p-4 bg-purple-50 border border-purple-200 rounded-lg">
                <MapPin className="h-5 w-5 text-purple-600 mt-0.5" />
                <div>
                  <h3 className="font-medium text-purple-900" data-testid="text-site-recommendation">Site Recommendation</h3>
                  <p className="text-sm text-purple-700 mt-1">
                    3 new development sites match your criteria in the downtown area. High impact potential.
                  </p>
                  <button className="text-sm font-medium text-purple-600 hover:text-purple-500 mt-2" data-testid="button-view-sites">
                    Explore Sites →
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Recent Activity & Quick Actions */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <div className="bg-white rounded-lg border">
              <div className="p-6 border-b border-gray-200">
                <h2 className="text-lg font-semibold text-gray-900">Quick Actions</h2>
              </div>
              <div className="p-6 grid grid-cols-2 gap-4">
                <button className="flex items-center space-x-3 p-4 border border-gray-200 rounded-lg hover:border-teal-300 hover:bg-teal-50 transition-colors" data-testid="button-explore-grants">
                  <DollarSign className="h-6 w-6 text-teal-600" />
                  <span className="font-medium text-gray-900">Explore Grants</span>
                </button>
                
                <button className="flex items-center space-x-3 p-4 border border-gray-200 rounded-lg hover:border-blue-300 hover:bg-blue-50 transition-colors" data-testid="button-map-view">
                  <MapPin className="h-6 w-6 text-blue-600" />
                  <span className="font-medium text-gray-900">Map View</span>
                </button>
                
                <button className="flex items-center space-x-3 p-4 border border-gray-200 rounded-lg hover:border-green-300 hover:bg-green-50 transition-colors" data-testid="button-upload-docs">
                  <FileText className="h-6 w-6 text-green-600" />
                  <span className="font-medium text-gray-900">Upload Docs</span>
                </button>
                
                <button className="flex items-center space-x-3 p-4 border border-gray-200 rounded-lg hover:border-purple-300 hover:bg-purple-50 transition-colors" data-testid="button-view-reports">
                  <TrendingUp className="h-6 w-6 text-purple-600" />
                  <span className="font-medium text-gray-900">View Reports</span>
                </button>
              </div>
            </div>

            {/* Upcoming Deadlines */}
            <div className="bg-white rounded-lg border">
              <div className="p-6 border-b border-gray-200">
                <h2 className="text-lg font-semibold text-gray-900">Upcoming Deadlines</h2>
              </div>
              <div className="p-6 space-y-3">
                <div className="flex items-center space-x-3">
                  <Calendar className="h-4 w-4 text-orange-500" />
                  <div>
                    <p className="text-sm font-medium text-gray-900" data-testid="text-deadline-grant">HUD Grant Application</p>
                    <p className="text-xs text-gray-500">Due in 12 days</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <Calendar className="h-4 w-4 text-red-500" />
                  <div>
                    <p className="text-sm font-medium text-gray-900" data-testid="text-deadline-report">Quarterly Impact Report</p>
                    <p className="text-xs text-gray-500">Due in 5 days</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <Calendar className="h-4 w-4 text-blue-500" />
                  <div>
                    <p className="text-sm font-medium text-gray-900" data-testid="text-deadline-training">Grant Writing Workshop</p>
                    <p className="text-xs text-gray-500">Next Tuesday</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}