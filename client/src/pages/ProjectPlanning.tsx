import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, MapPin, DollarSign, Calendar, FileText, Users, CheckCircle } from "lucide-react";

interface Site {
  id: string;
  name: string;
  address: string;
  type: "vacant-lot" | "renovation" | "new-construction";
  size: string;
  zoning: string;
  eligibleFunding: string[];
  demographics: string;
  estimatedCost: string;
}

const mockSites: { [key: string]: Site } = {
  "site-1": {
    id: "site-1",
    name: "Downtown Community Site",
    address: "1234 Main St",
    type: "vacant-lot",
    size: "0.5 acres",
    zoning: "R-2 Residential",
    eligibleFunding: ["HUD Community Block Grant", "LIHTC"],
    demographics: "Low-income, 65% minority",
    estimatedCost: "$1.2M"
  },
  "site-2": {
    id: "site-2", 
    name: "Riverside Housing Project",
    address: "567 River Ave",
    type: "new-construction",
    size: "1.2 acres",
    zoning: "R-3 Multi-family",
    eligibleFunding: ["HUD Community Block Grant", "HOME Funds", "CDBG"],
    demographics: "Mixed-income, 45% minority",
    estimatedCost: "$2.8M"
  },
  "site-3": {
    id: "site-3",
    name: "Historic Rehab Opportunity",
    address: "890 Heritage Blvd",
    type: "renovation",
    size: "0.3 acres",
    zoning: "Historic District",
    eligibleFunding: ["Historic Tax Credits", "LIHTC"],
    demographics: "Mixed-income, 30% minority",
    estimatedCost: "$850K"
  },
  "site-4": {
    id: "site-4",
    name: "Eastside Development Site",
    address: "321 Community Way",
    type: "vacant-lot",
    size: "0.8 acres",
    zoning: "R-4 High-density",
    eligibleFunding: ["CDBG", "HOME Funds"],
    demographics: "Low-income, 75% minority",
    estimatedCost: "$1.8M"
  }
};

export default function ProjectPlanning() {
  const navigate = useNavigate();
  const { siteId } = useParams();
  const site = siteId ? mockSites[siteId] : null;
  
  const [projectName, setProjectName] = useState("");
  const [projectDescription, setProjectDescription] = useState("");
  const [targetStartDate, setTargetStartDate] = useState("");
  const [selectedFunding, setSelectedFunding] = useState<string[]>([]);

  // Get user data from localStorage
  const userStr = localStorage.getItem("ci_user");
  const user = userStr ? JSON.parse(userStr) : null;

  const handleFundingToggle = (funding: string) => {
    setSelectedFunding(prev => 
      prev.includes(funding) 
        ? prev.filter(f => f !== funding)
        : [...prev, funding]
    );
  };

  const handleCreateProject = () => {
    // In a real app, this would save to backend
    const projectData = {
      id: Date.now().toString(),
      name: projectName,
      description: projectDescription,
      site: site,
      targetStartDate,
      selectedFunding,
      createdBy: user?.email,
      status: "planning"
    };
    
    console.log("Creating project:", projectData);
    
    // Navigate back to dashboard with success message
    navigate("/app/dashboard");
  };

  if (!site) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Site Not Found</h2>
          <p className="text-gray-600 mb-4">The requested development site could not be found.</p>
          <button 
            onClick={() => navigate("/app/map")}
            className="bg-teal-600 text-white px-4 py-2 rounded-md hover:bg-teal-700"
          >
            Back to Map
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-4">
            <div className="flex items-center space-x-4">
              <button 
                onClick={() => navigate("/app/map")}
                className="flex items-center text-gray-600 hover:text-gray-900 transition-colors"
                data-testid="button-back-map"
              >
                <ArrowLeft className="h-5 w-5 mr-2" />
                Back to Map
              </button>
              <div>
                <h1 className="text-2xl font-bold text-gray-900" data-testid="text-planning-title">
                  Project Planning
                </h1>
                <p className="text-gray-600" data-testid="text-planning-subtitle">
                  Create a new community development project
                </p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm font-medium text-gray-900">{user?.organization || "Your Organization"}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Site Information */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg border p-6 sticky top-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <MapPin className="h-5 w-5 mr-2" />
                Selected Site
              </h3>
              
              <div className="space-y-3">
                <div>
                  <h4 className="font-medium text-gray-900" data-testid="text-site-name">{site.name}</h4>
                  <p className="text-sm text-gray-600" data-testid="text-site-address">{site.address}</p>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs font-medium text-gray-500">Size</p>
                    <p className="text-sm text-gray-900">{site.size}</p>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-gray-500">Zoning</p>
                    <p className="text-sm text-gray-900">{site.zoning}</p>
                  </div>
                </div>

                <div>
                  <p className="text-xs font-medium text-gray-500 mb-1">Available Funding</p>
                  <div className="flex flex-wrap gap-1">
                    {site.eligibleFunding.map((fund, idx) => (
                      <span key={idx} className="px-2 py-1 bg-teal-100 text-teal-800 text-xs rounded">
                        {fund}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-xs font-medium text-gray-500">Demographics</p>
                  <p className="text-sm text-gray-900">{site.demographics}</p>
                </div>

                <div>
                  <p className="text-xs font-medium text-gray-500">Estimated Cost</p>
                  <p className="text-lg font-bold text-green-600">{site.estimatedCost}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Project Planning Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg border p-6" data-testid="panel-project-planning">
              <h3 className="text-lg font-semibold text-gray-900 mb-6">Project Details</h3>
              
              <form className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Project Name *
                  </label>
                  <input
                    type="text"
                    value={projectName}
                    onChange={(e) => setProjectName(e.target.value)}
                    placeholder="Enter a descriptive project name"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                    data-testid="input-project-name"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Project Description
                  </label>
                  <textarea
                    value={projectDescription}
                    onChange={(e) => setProjectDescription(e.target.value)}
                    placeholder="Describe the project goals, target population, and expected outcomes"
                    rows={4}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                    data-testid="input-project-description"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Target Start Date
                  </label>
                  <input
                    type="date"
                    value={targetStartDate}
                    onChange={(e) => setTargetStartDate(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                    data-testid="input-start-date"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Select Funding Sources
                  </label>
                  <div className="space-y-2">
                    {site.eligibleFunding.map((funding) => (
                      <label key={funding} className="flex items-center">
                        <input
                          type="checkbox"
                          checked={selectedFunding.includes(funding)}
                          onChange={() => handleFundingToggle(funding)}
                          className="h-4 w-4 text-teal-600 focus:ring-teal-500 border-gray-300 rounded"
                          data-testid={`checkbox-funding-${funding.replace(/\s+/g, '-').toLowerCase()}`}
                        />
                        <span className="ml-2 text-sm text-gray-900">{funding}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="flex space-x-4">
                  <button
                    type="button"
                    onClick={() => navigate("/app/map")}
                    className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors"
                    data-testid="button-cancel"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={handleCreateProject}
                    disabled={!projectName.trim()}
                    className="flex-1 px-4 py-2 bg-teal-600 text-white rounded-md hover:bg-teal-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
                    data-testid="button-create-project"
                  >
                    Create Project
                  </button>
                </div>
              </form>
            </div>

            {/* Next Steps */}
            <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-6">
              <h4 className="font-medium text-blue-900 mb-3 flex items-center">
                <CheckCircle className="h-5 w-5 mr-2" />
                Next Steps After Project Creation
              </h4>
              <ul className="text-sm text-blue-800 space-y-2">
                <li>• Submit funding applications to selected sources</li>
                <li>• Develop detailed project timeline and milestones</li>
                <li>• Coordinate with compliance officer for regulatory requirements</li>
                <li>• Begin community engagement and stakeholder outreach</li>
                <li>• Establish partnerships with local contractors and suppliers</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}