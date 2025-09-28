import React, { useState } from "react";
import { MapPin, Filter, Search, Home, Building, Zap, DollarSign, Users, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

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
  x: number;
  y: number;
}

const mockSites: Site[] = [
  {
    id: "site-1",
    name: "Downtown Community Site",
    address: "1234 Main St",
    type: "vacant-lot",
    size: "0.5 acres",
    zoning: "R-2 Residential",
    eligibleFunding: ["HUD Community Block Grant", "LIHTC"],
    demographics: "Low-income, 65% minority",
    estimatedCost: "$1.2M",
    x: 35,
    y: 40
  },
  {
    id: "site-2", 
    name: "Riverside Housing Project",
    address: "567 River Ave",
    type: "new-construction",
    size: "1.2 acres",
    zoning: "R-3 Multi-family",
    eligibleFunding: ["HUD Community Block Grant", "HOME Funds", "CDBG"],
    demographics: "Mixed-income, 45% minority",
    estimatedCost: "$2.8M",
    x: 60,
    y: 25
  },
  {
    id: "site-3",
    name: "Historic Rehab Opportunity",
    address: "890 Heritage Blvd",
    type: "renovation",
    size: "0.3 acres",
    zoning: "Historic District",
    eligibleFunding: ["Historic Tax Credits", "LIHTC"],
    demographics: "Mixed-income, 30% minority",
    estimatedCost: "$850K",
    x: 25,
    y: 65
  },
  {
    id: "site-4",
    name: "Eastside Development Site",
    address: "321 Community Way",
    type: "vacant-lot",
    size: "0.8 acres",
    zoning: "R-4 High-density",
    eligibleFunding: ["CDBG", "HOME Funds"],
    demographics: "Low-income, 75% minority",
    estimatedCost: "$1.8M",
    x: 75,
    y: 55
  }
];

export default function MapPage() {
  const navigate = useNavigate();
  const [selectedSite, setSelectedSite] = useState<Site | null>(null);
  const [filterType, setFilterType] = useState<string>("all");
  const [searchTerm, setSearchTerm] = useState("");

  // Get user data from localStorage
  const userStr = localStorage.getItem("ci_user");
  const user = userStr ? JSON.parse(userStr) : null;

  const filteredSites = mockSites.filter(site => {
    const matchesType = filterType === "all" || site.type === filterType;
    const matchesSearch = site.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         site.address.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesType && matchesSearch;
  });

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "vacant-lot": return <Home className="h-4 w-4" />;
      case "renovation": return <Building className="h-4 w-4" />;
      case "new-construction": return <Zap className="h-4 w-4" />;
      default: return <MapPin className="h-4 w-4" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "vacant-lot": return "bg-green-500";
      case "renovation": return "bg-blue-500";
      case "new-construction": return "bg-purple-500";
      default: return "bg-gray-500";
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-4">
            <div className="flex items-center space-x-4">
              <button 
                onClick={() => navigate("/app/dashboard")}
                className="flex items-center text-gray-600 hover:text-gray-900 transition-colors"
                data-testid="button-back-dashboard"
              >
                <ArrowLeft className="h-5 w-5 mr-2" />
                Back to Dashboard
              </button>
              <div>
                <h1 className="text-2xl font-bold text-gray-900" data-testid="text-map-title">
                  Site Selection Map
                </h1>
                <p className="text-gray-600" data-testid="text-map-subtitle">
                  Discover and evaluate community development opportunities
                </p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm font-medium text-gray-900">{user?.organization || "Your Organization"}</p>
              <p className="text-xs text-gray-500">{filteredSites.length} sites available</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Filters and Search */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white rounded-lg border p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <Filter className="h-5 w-5 mr-2" />
                Filters & Search
              </h3>
              
              {/* Search */}
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">Search Sites</label>
                <div className="relative">
                  <Search className="h-4 w-4 absolute left-3 top-3 text-gray-400" />
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search by name or address..."
                    className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                    data-testid="input-search-sites"
                  />
                </div>
              </div>

              {/* Type Filter */}
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">Project Type</label>
                <select
                  value={filterType}
                  onChange={(e) => setFilterType(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                  data-testid="select-project-type"
                >
                  <option value="all">All Types</option>
                  <option value="vacant-lot">Vacant Lot Development</option>
                  <option value="renovation">Historic Renovation</option>
                  <option value="new-construction">New Construction</option>
                </select>
              </div>

              {/* Legend */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Map Legend</label>
                <div className="space-y-2">
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
                    <span className="text-sm text-gray-600">Vacant Lot</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-blue-500 rounded-full mr-2"></div>
                    <span className="text-sm text-gray-600">Renovation</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-purple-500 rounded-full mr-2"></div>
                    <span className="text-sm text-gray-600">New Construction</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Site Details */}
            {selectedSite && (
              <div className="bg-white rounded-lg border p-6" data-testid="panel-site-details">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Site Details</h3>
                <div className="space-y-3">
                  <div>
                    <h4 className="font-medium text-gray-900" data-testid="text-site-name">{selectedSite.name}</h4>
                    <p className="text-sm text-gray-600" data-testid="text-site-address">{selectedSite.address}</p>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-xs font-medium text-gray-500">Size</p>
                      <p className="text-sm text-gray-900" data-testid="text-site-size">{selectedSite.size}</p>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-gray-500">Zoning</p>
                      <p className="text-sm text-gray-900" data-testid="text-site-zoning">{selectedSite.zoning}</p>
                    </div>
                  </div>

                  <div>
                    <p className="text-xs font-medium text-gray-500 mb-1">Eligible Funding</p>
                    <div className="flex flex-wrap gap-1">
                      {selectedSite.eligibleFunding.map((fund, idx) => (
                        <span key={idx} className="px-2 py-1 bg-teal-100 text-teal-800 text-xs rounded">
                          {fund}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="text-xs font-medium text-gray-500">Demographics</p>
                    <p className="text-sm text-gray-900" data-testid="text-site-demographics">{selectedSite.demographics}</p>
                  </div>

                  <div>
                    <p className="text-xs font-medium text-gray-500">Estimated Cost</p>
                    <p className="text-lg font-bold text-green-600" data-testid="text-site-cost">{selectedSite.estimatedCost}</p>
                  </div>

                  <button 
                    onClick={() => navigate(`/app/project-planning/${selectedSite.id}`)}
                    className="w-full mt-4 bg-teal-600 text-white py-2 px-4 rounded-md hover:bg-teal-700 transition-colors" 
                    data-testid="button-start-project"
                  >
                    Start Project Planning
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Map Area */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg border">
              <div className="p-6 border-b border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900">Development Sites Map</h3>
                <p className="text-sm text-gray-600 mt-1">Click on markers to view site details</p>
              </div>
              
              <div className="relative" style={{ height: "600px" }}>
                {/* Map Background */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-green-50 rounded-b-lg">
                  <div className="absolute inset-0 opacity-10">
                    {/* Grid pattern to simulate map */}
                    <svg className="w-full h-full">
                      <defs>
                        <pattern id="grid" width="50" height="50" patternUnits="userSpaceOnUse">
                          <path d="M 50 0 L 0 0 0 50" fill="none" stroke="#e5e7eb" strokeWidth="1"/>
                        </pattern>
                      </defs>
                      <rect width="100%" height="100%" fill="url(#grid)" />
                    </svg>
                  </div>
                  
                  {/* Street lines */}
                  <div className="absolute inset-0">
                    <div className="absolute w-full h-1 bg-gray-300 top-1/4"></div>
                    <div className="absolute w-full h-1 bg-gray-300 top-1/2"></div>
                    <div className="absolute w-full h-1 bg-gray-300 top-3/4"></div>
                    <div className="absolute w-1 h-full bg-gray-300 left-1/4"></div>
                    <div className="absolute w-1 h-full bg-gray-300 left-1/2"></div>
                    <div className="absolute w-1 h-full bg-gray-300 left-3/4"></div>
                  </div>
                </div>

                {/* Site Markers */}
                {filteredSites.map((site) => (
                  <button
                    key={site.id}
                    onClick={() => setSelectedSite(site)}
                    className={`absolute transform -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full flex items-center justify-center text-white shadow-lg hover:scale-110 transition-transform ${getTypeColor(site.type)} ${selectedSite?.id === site.id ? 'ring-4 ring-teal-300' : ''}`}
                    style={{ left: `${site.x}%`, top: `${site.y}%` }}
                    data-testid={`marker-${site.id}`}
                  >
                    {getTypeIcon(site.type)}
                  </button>
                ))}

                {/* Map Controls */}
                <div className="absolute top-4 right-4 space-y-2">
                  <button className="w-10 h-10 bg-white border border-gray-300 rounded-md flex items-center justify-center hover:bg-gray-50 shadow-sm">
                    <span className="text-lg font-bold text-gray-600">+</span>
                  </button>
                  <button className="w-10 h-10 bg-white border border-gray-300 rounded-md flex items-center justify-center hover:bg-gray-50 shadow-sm">
                    <span className="text-lg font-bold text-gray-600">-</span>
                  </button>
                </div>

                {/* No Selection State */}
                {!selectedSite && (
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="text-center">
                      <MapPin className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                      <p className="text-gray-500 font-medium">Click on a site marker to view details</p>
                      <p className="text-gray-400 text-sm">{filteredSites.length} development sites available</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}