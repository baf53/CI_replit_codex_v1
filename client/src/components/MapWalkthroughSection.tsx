import { useState, useEffect, useRef } from "react";
import maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";

const aiIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="w-6 h-6">
    <path d="M12 2a10 10 0 1 0 10 10A10.011 10.011 0 0 0 12 2zm3.47 14.53-3-3a.75.75 0 0 1-.22-.53V8a.75.75 0 0 1 1.5 0v4.19l2.78 2.78a.75.75 0 0 1-1.06 1.06z"/>
  </svg>
);

// Sample property data for demonstration - Bartlesville, OK area
const propertyData = {
  type: "FeatureCollection" as const,
  features: [
    {
      type: "Feature" as const,
      properties: {
        id: "lot-a-101",
        name: "Lot A-101",
        district: "Single-family residential property",
        income_level: "Low Income",
        housing_type: "Single Family",
        grants: ["Housing Rehab", "Utility Asset"]
      },
      geometry: {
        type: "Polygon" as const,
        coordinates: [[
          [-95.9485, 36.7385],
          [-95.9480, 36.7385], 
          [-95.9480, 36.7380],
          [-95.9485, 36.7380],
          [-95.9485, 36.7385]
        ]]
      }
    }
  ]
};

const getSteps = (expandedGrants: Record<string, boolean>, toggleGrantExpansion: (grantId: string) => void) => [
  {
    title: 'Identify & View Eligibility',
    description: 'Property selection with qualification check',
    mapOverlay: (
      <>
        <div className="bg-teal-50 p-4 rounded-lg mb-4">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-teal-600">📍</span>
            <span className="font-bold text-primary">Lot A-101</span>
          </div>
          <div className="text-sm text-primary/70">Single-family residential property</div>
        </div>

      </>
    ),
    rightPanel: (
      <>
        <div className="bg-teal-50 border-l-4 border-teal-500 rounded-r-lg mb-4">
          <button 
            onClick={() => toggleGrantExpansion('zoning')}
            className="w-full p-4 flex items-center justify-between text-left hover:bg-teal-100 transition-colors"
            data-testid="dropdown-zoning"
          >
            <div className="font-bold text-primary">Zoning</div>
            <svg 
              className={`w-4 h-4 text-primary transition-transform ${expandedGrants['zoning'] ? 'rotate-180' : ''}`}
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          {expandedGrants['zoning'] && (
            <div className="px-4 pb-4 border-t border-teal-200">
              <div className="bg-teal-50 p-4 rounded-lg mt-2 mb-4">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-teal-600">📍</span>
                  <span className="font-bold text-primary">Lot A-101</span>
                </div>
                <div className="text-sm text-primary/70">Single-family residential property</div>
              </div>

              <div className="space-y-3">
                <div className="bg-red-50 p-3 rounded-lg">
                  <div className="flex justify-between items-center">
                    <span className="font-medium text-primary">Income Level</span>
                    <span className="bg-red-200 px-2 py-1 rounded text-sm font-bold">Low Income</span>
                  </div>
                </div>

                <div className="bg-blue-50 p-3 rounded-lg">
                  <div className="flex justify-between items-center">
                    <span className="font-medium text-primary">Housing Type</span>
                    <div className="flex items-center gap-1">
                      <span className="text-blue-600">🏠</span>
                      <span className="font-medium">Single Family</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="space-y-3">
          <div className="bg-white p-3 rounded-lg border">
            <div className="font-semibold text-primary mb-1">Available Programs</div>
            <div className="text-lg font-bold text-primary">3</div>
            <div className="text-xs text-primary/60">Funding sources matched</div>
          </div>
        </div>
      </>
    )
  },
  {
    title: 'Match Funding',
    description: 'Available programs for this lot',
    mapOverlay: (
      <>
        <div className="bg-blue-50 p-4 rounded-lg mb-4">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-blue-600">📊</span>
            <span 
              className="font-bold text-primary cursor-help relative group inline-block"
              data-testid="ai-powered-matching-tooltip"
            >
              AI-Powered Matching
              <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-2 bg-gray-900 text-white text-sm rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-opacity duration-200 z-50 pointer-events-none w-72 text-center">
                <div>AI analysis found 3 funding programs with $160K+ potential.</div>
                <div className="mt-1">Stack Housing Rehab + Utility programs for maximum impact.</div>
                <div className="absolute top-full left-1/2 transform -translate-x-1/2 border-4 border-transparent border-t-gray-900"></div>
              </div>
            </span>
          </div>
          <div className="text-sm text-primary/70">Funding sources matched based on lot eligibility and project goals.</div>
        </div>

        <div className="space-y-4">
          <div className="bg-green-50 border-l-4 border-green-500 rounded-r-lg">
            <button 
              onClick={() => toggleGrantExpansion('housing-rehab')}
              className="w-full p-4 flex items-center justify-between text-left hover:bg-green-100 transition-colors"
              data-testid="dropdown-housing-rehab"
            >
              <div className="font-bold text-primary">Housing Rehab Program</div>
              <div className="flex items-center gap-2">
                <span className="text-lg font-bold text-green-600">$75K Max</span>
                <svg 
                  className={`w-4 h-4 text-primary transition-transform ${expandedGrants['housing-rehab'] ? 'rotate-180' : ''}`}
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </button>
            {expandedGrants['housing-rehab'] && (
              <div className="px-4 pb-4 border-t border-green-200">
                <div className="text-sm text-primary/70 mb-2 mt-2">Single-family homes in low-income areas qualify for rehabilitation funding</div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-green-600">✓</span>
                  <span className="font-semibold">Eligible - 95% Match</span>
                </div>
                <div className="text-xs text-primary/60">Requires 10% local match + Environmental review needed</div>
              </div>
            )}
          </div>

          <div className="bg-blue-50 border-l-4 border-blue-500 rounded-r-lg">
            <button 
              onClick={() => toggleGrantExpansion('utility-assistance')}
              className="w-full p-4 flex items-center justify-between text-left hover:bg-blue-100 transition-colors"
              data-testid="dropdown-utility-assistance"
            >
              <div className="font-bold text-primary">Utility Assistance Program</div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-semibold text-blue-600">Available</span>
                <svg 
                  className={`w-4 h-4 text-primary transition-transform ${expandedGrants['utility-assistance'] ? 'rotate-180' : ''}`}
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </button>
            {expandedGrants['utility-assistance'] && (
              <div className="px-4 pb-4 border-t border-blue-200">
                <div className="text-sm text-primary/70 mb-2 mt-2">Infrastructure upgrades and energy efficiency improvements</div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-blue-600">✓</span>
                  <span className="font-semibold">Eligible - 88% Match</span>
                </div>
                <div className="text-xs text-primary/60">Can stack with rehab program • No local match required</div>
              </div>
            )}
          </div>
        </div>
      </>
    ),
    rightPanel: (
      <>
        <div className="bg-purple-50 border-l-4 border-purple-500 rounded-r-lg mb-4">
          <button 
            onClick={() => toggleGrantExpansion('housing-stability')}
            className="w-full p-4 flex items-center justify-between text-left hover:bg-purple-100 transition-colors"
            data-testid="dropdown-housing-stability"
          >
            <div className="font-bold text-primary">Housing Stability Program</div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold text-purple-600">Secondary</span>
              <svg 
                className={`w-4 h-4 text-primary transition-transform ${expandedGrants['housing-stability'] ? 'rotate-180' : ''}`}
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </button>
          {expandedGrants['housing-stability'] && (
            <div className="px-4 pb-4 border-t border-purple-200">
              <div className="text-sm text-primary/70 mb-2 mt-2">Eviction prevention and supportive services funding</div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-purple-600">⏱</span>
                <span className="font-semibold">Partial Match - 65%</span>
              </div>
              <div className="text-xs text-primary/60">Best suited for multi-family or mixed-use developments</div>
            </div>
          )}
        </div>

      </>
    )
  },
  {
    title: 'Generate Timeline & Budget',
    description: 'AI-powered project planning',
    mapOverlay: (
      <>
        <div className="bg-purple-50 p-4 rounded-lg mb-4">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-purple-600">🤖</span>
            <span className="font-bold text-primary">AI-Generated Planning</span>
          </div>
          <div className="text-sm text-primary/70">Comprehensive project timelines and cost estimates created automatically.</div>
        </div>

        <div className="bg-green-50 border-l-4 border-green-500 rounded-r-lg">
          <button 
            onClick={() => toggleGrantExpansion('budget-summary')}
            className="w-full p-4 flex items-center justify-between text-left hover:bg-green-100 transition-colors"
            data-testid="dropdown-budget-summary"
          >
            <div className="font-bold text-primary">Project Budget Summary</div>
            <svg 
              className={`w-4 h-4 text-primary transition-transform ${expandedGrants['budget-summary'] ? 'rotate-180' : ''}`}
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          {expandedGrants['budget-summary'] && (
            <div className="px-4 pb-4 border-t border-green-200">
              <div className="grid grid-cols-2 gap-4 mt-3">
                <div className="bg-white p-3 rounded-lg">
                  <div className="text-xs text-primary/60">Total Cost:</div>
                  <div className="text-lg font-bold text-primary">$385,000</div>
                </div>
                <div className="bg-white p-3 rounded-lg">
                  <div className="text-xs text-primary/60">Grant Funding:</div>
                  <div className="text-lg font-bold text-green-600">$275,000</div>
                </div>
                <div className="bg-white p-3 rounded-lg">
                  <div className="text-xs text-primary/60">Local Match:</div>
                  <div className="text-lg font-bold text-orange-600">$110,000</div>
                </div>
                <div className="bg-white p-3 rounded-lg">
                  <div className="text-xs text-primary/60">Timeline:</div>
                  <div className="text-lg font-bold text-blue-600">18 months</div>
                </div>
              </div>
            </div>
          )}
        </div>
      </>
    ),
    rightPanel: (
      <>
        <div className="bg-blue-50 border-l-4 border-blue-500 rounded-r-lg mb-4">
          <button 
            onClick={() => toggleGrantExpansion('timeline')}
            className="w-full p-4 flex items-center justify-between text-left hover:bg-blue-100 transition-colors"
            data-testid="dropdown-timeline"
          >
            <div className="font-bold text-primary">5-Phase Project Timeline</div>
            <svg 
              className={`w-4 h-4 text-primary transition-transform ${expandedGrants['timeline'] ? 'rotate-180' : ''}`}
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          {expandedGrants['timeline'] && (
            <div className="px-4 pb-4 border-t border-blue-200">
              <div className="space-y-3 mt-3">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                    <span className="text-sm">Grant application</span>
                  </div>
                  <span className="text-sm font-semibold text-blue-600">Month 1-2</span>
                </div>
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                    <span className="text-sm">Environmental review</span>
                  </div>
                  <span className="text-sm font-semibold text-blue-600">Month 3-4</span>
                </div>
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                    <span className="text-sm">Permits & approvals</span>
                  </div>
                  <span className="text-sm font-semibold text-blue-600">Month 5-7</span>
                </div>
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                    <span className="text-sm">Construction phase</span>
                  </div>
                  <span className="text-sm font-semibold text-blue-600">Month 8-16</span>
                </div>
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                    <span className="text-sm">Final inspections</span>
                  </div>
                  <span className="text-sm font-semibold text-blue-600">Month 17-18</span>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="bg-yellow-50 border-l-4 border-yellow-500 rounded-r-lg">
          <button 
            onClick={() => toggleGrantExpansion('risk-mitigation')}
            className="w-full p-4 flex items-center justify-between text-left hover:bg-yellow-100 transition-colors"
            data-testid="dropdown-risk-mitigation"
          >
            <div className="font-bold text-primary">Risk Mitigation Strategy</div>
            <svg 
              className={`w-4 h-4 text-primary transition-transform ${expandedGrants['risk-mitigation'] ? 'rotate-180' : ''}`}
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          {expandedGrants['risk-mitigation'] && (
            <div className="px-4 pb-4 border-t border-yellow-200">
              <div className="space-y-2 text-sm mt-3">
                <div className="flex items-start gap-2">
                  <span className="text-yellow-600">⚠</span>
                  <span><strong>Historic review buffer:</strong> +2-3 months added to timeline</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-yellow-600">⚠</span>
                  <span><strong>Weather considerations:</strong> Construction scheduled months 8-16</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-yellow-600">⚠</span>
                  <span><strong>Contingency fund:</strong> 15% of project budget ($57,750)</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </>
    )
  },
  {
    title: 'Build Your Project Team',
    description: 'AI-driven partner matching and task assignment',
    mapOverlay: (
      <>
        <div className="bg-purple-50 p-4 rounded-lg mb-4">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-purple-600">🤖</span>
            <span className="font-bold text-primary">AI-Powered Team Assembly</span>
          </div>
          <div className="text-sm text-primary/70">Our system automates partner matching and task assignment to move your project forward.</div>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg">
          <button 
            onClick={() => toggleGrantExpansion('project-team')}
            className="w-full p-4 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
            data-testid="dropdown-project-team"
          >
            <div className="font-bold text-primary">Project Team Organizational Chart</div>
            <svg 
              className={`w-4 h-4 text-primary transition-transform ${expandedGrants['project-team'] ? 'rotate-180' : ''}`}
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          {expandedGrants['project-team'] && (
            <div className="px-4 pb-4 border-t border-gray-200">
              <div className="text-center mb-4 mt-4">
                <div className="flex justify-center mb-2">
                  <div className="bg-teal-600 w-12 h-12 rounded-full flex items-center justify-center">
                    <span className="text-white text-xl">🏠</span>
                  </div>
                </div>
                <div className="font-bold text-primary">Lot A-101 Project</div>
                <div className="text-sm text-teal-600">Housing Rehabilitation Initiative</div>
              </div>

              <div className="space-y-4">
                <div>
                  <div className="font-semibold text-primary mb-3">Internal Team</div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-blue-50 p-3 rounded-lg text-center">
                      <div className="flex items-center justify-center w-8 h-8 bg-blue-600 rounded-full mx-auto mb-2">
                        <span className="text-white text-xs">📊</span>
                      </div>
                      <div className="font-semibold text-sm">Project Lead</div>
                      <div className="text-sm text-primary/70">Sarah M.</div>
                    </div>
                    <div className="bg-green-50 p-3 rounded-lg text-center">
                      <div className="flex items-center justify-center w-8 h-8 bg-green-600 rounded-full mx-auto mb-2">
                        <span className="text-white text-xs">$</span>
                      </div>
                      <div className="font-semibold text-sm">Finance Manager</div>
                      <div className="text-sm text-primary/70">Mike K.</div>
                    </div>
                  </div>
                </div>

                <div>
                  <div className="font-semibold text-primary mb-3">External Partners</div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-orange-50 p-3 rounded-lg text-center">
                      <div className="flex items-center justify-center w-8 h-8 bg-orange-600 rounded-full mx-auto mb-2">
                        <span className="text-white text-xs">🤝</span>
                      </div>
                      <div className="font-semibold text-sm">Community Partner</div>
                      <div className="text-sm text-primary/70">Local CDC</div>
                    </div>
                    <div className="bg-purple-50 p-3 rounded-lg text-center">
                      <div className="flex items-center justify-center w-8 h-8 bg-purple-600 rounded-full mx-auto mb-2">
                        <span className="text-white text-xs">🔨</span>
                      </div>
                      <div className="font-semibold text-sm">Contractor</div>
                      <div className="text-sm text-primary/70">ABC Build</div>
                    </div>
                  </div>
                </div>

                <div>
                  <div className="font-semibold text-primary mb-3">Support Services</div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-blue-50 p-3 rounded-lg text-center">
                      <div className="flex items-center justify-center w-8 h-8 bg-blue-600 rounded-full mx-auto mb-2">
                        <span className="text-white text-xs">🎓</span>
                      </div>
                      <div className="font-semibold text-sm">Education Services</div>
                      <div className="text-sm text-primary/70">Literacy Program</div>
                    </div>
                    <div className="bg-teal-50 p-3 rounded-lg text-center">
                      <div className="flex items-center justify-center w-8 h-8 bg-teal-600 rounded-full mx-auto mb-2">
                        <span className="text-white text-xs">👥</span>
                      </div>
                      <div className="font-semibold text-sm">Community Services</div>
                      <div className="text-sm text-primary/70">Outreach Team</div>
                    </div>
                  </div>
                </div>

                <div className="bg-gray-50 p-3 rounded-lg mt-4">
                  <div className="grid grid-cols-4 gap-4 text-center">
                    <div>
                      <div className="text-lg font-bold text-primary">2</div>
                      <div className="text-xs text-primary/70">Internal Staff</div>
                    </div>
                    <div>
                      <div className="text-lg font-bold text-primary">2</div>
                      <div className="text-xs text-primary/70">External Partners</div>
                    </div>
                    <div>
                      <div className="text-lg font-bold text-primary">2</div>
                      <div className="text-xs text-primary/70">Support Services</div>
                    </div>
                    <div>
                      <div className="text-lg font-bold text-teal-600">6</div>
                      <div className="text-xs text-primary/70">Total Team Members</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </>
    ),
    rightPanel: (
      <>
        <div className="mb-4">
          <div className="font-bold text-primary mb-2">Automated Task Assignments</div>
          <div className="space-y-2 text-sm">
            <div className="flex items-center gap-2">
              <span className="text-blue-600">✓</span>
              <span>Grant application prep → Sarah M.</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-green-600">✓</span>
              <span>Budget & match funding → Mike K.</span>
            </div>
          </div>
        </div>

        <div>
          <div className="font-bold text-primary mb-2">Partner Recommendations</div>
          <div className="space-y-2 text-sm">
            <div className="flex items-center gap-2">
              <span className="text-orange-600">👥</span>
              <span>Community outreach → Local CDC</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-purple-600">💜</span>
              <span>Financial literacy → Education Center</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-teal-600">📍</span>
              <span>Food assistance → Local Food Bank</span>
            </div>
          </div>
        </div>
      </>
    )
  },
  {
    title: 'Connect to Vision Plan',
    description: 'Lot A-101 Progress',
    mapOverlay: (
      <>
        <div className="bg-purple-50 p-4 rounded-lg mb-4">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-purple-600">💡</span>
            <span className="font-bold text-primary">Automated insights generated from your vision plan.</span>
          </div>
          <div className="text-sm text-primary/70">Our AI compares your progress against your neighborhood's goals, keeping you accountable and ahead of schedule.</div>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg mb-4">
          <button 
            onClick={() => toggleGrantExpansion('community-vision')}
            className="w-full p-4 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
            data-testid="dropdown-community-vision"
          >
            <div className="flex items-center gap-2">
              <span className="text-teal-600">🎯</span>
              <div className="font-bold text-primary">Community Vision Progress</div>
            </div>
            <svg 
              className={`w-4 h-4 text-primary transition-transform ${expandedGrants['community-vision'] ? 'rotate-180' : ''}`}
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          {expandedGrants['community-vision'] && (
            <div className="px-4 pb-4 border-t border-gray-200">
              <div className="space-y-4 mt-4">
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-sm font-medium">Affordable Housing Units</span>
                    <span className="font-bold text-teal-600">68%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-teal-600 h-2 rounded-full" style={{width: '68%'}}></div>
                  </div>
                  <div className="text-xs text-primary/60 mt-1">34 of 50 units completed</div>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-sm font-medium">Green Infrastructure</span>
                    <span className="font-bold text-green-600">82%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-green-600 h-2 rounded-full" style={{width: '82%'}}></div>
                  </div>
                  <div className="text-xs text-primary/60 mt-1">8 of 10 sustainability goals met</div>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-sm font-medium">Community Services</span>
                    <span className="font-bold text-red-500">45%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-red-500 h-2 rounded-full" style={{width: '45%'}}></div>
                  </div>
                  <div className="text-xs text-primary/60 mt-1">3 of 7 services established</div>
                </div>
              </div>
            </div>
          )}
        </div>
      </>
    ),
    rightPanel: (
      <>
        <div className="bg-white border border-gray-200 rounded-lg mb-4">
          <button 
            onClick={() => toggleGrantExpansion('key-milestones')}
            className="w-full p-4 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
            data-testid="dropdown-key-milestones"
          >
            <div className="flex items-center gap-2">
              <span className="text-green-600">✓</span>
              <div className="font-bold text-primary">Key Milestones</div>
            </div>
            <svg 
              className={`w-4 h-4 text-primary transition-transform ${expandedGrants['key-milestones'] ? 'rotate-180' : ''}`}
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          {expandedGrants['key-milestones'] && (
            <div className="px-4 pb-4 border-t border-gray-200">
              <div className="space-y-3 mt-4">
                <div className="flex items-center gap-3 p-2 bg-green-50 rounded-lg">
                  <span className="text-green-600">✓</span>
                  <div>
                    <div className="font-semibold text-sm">Grant application approved</div>
                    <div className="text-xs text-green-600">Completed 2 days early</div>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-2 bg-green-50 rounded-lg">
                  <span className="text-green-600">✓</span>
                  <div>
                    <div className="font-semibold text-sm">Environmental review</div>
                    <div className="text-xs text-green-600">Completed on schedule</div>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-2 bg-blue-50 rounded-lg">
                  <span className="text-blue-600">●</span>
                  <div>
                    <div className="font-semibold text-sm">Site inspection in progress</div>
                    <div className="text-xs text-blue-600">On track for completion</div>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-2 bg-gray-50 rounded-lg">
                  <span className="text-gray-500">○</span>
                  <div>
                    <div className="font-semibold text-sm">Construction permits</div>
                    <div className="text-xs text-gray-500">Scheduled: Next week</div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="text-green-600">$</span>
            <div className="font-bold text-primary">Funding Utilization</div>
          </div>
          
          <div className="grid grid-cols-2 gap-4 mb-3">
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">$198K</div>
              <div className="text-xs text-primary/60">Spent</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">$275K</div>
              <div className="text-xs text-primary/60">Awarded</div>
            </div>
          </div>
          
          <div className="w-full bg-gray-200 rounded-full h-3 mb-2">
            <div className="bg-green-600 h-3 rounded-full" style={{width: '72%'}}></div>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-green-600 font-semibold">72% utilized</span>
            <span className="text-primary/60">$77K remaining</span>
          </div>
        </div>
      </>
    )
  }
];

export default function MapWalkthroughSection() {
  const [currentStep, setCurrentStep] = useState(0);
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<maplibregl.Map | null>(null);
  const [mapLoaded, setMapLoaded] = useState(false);
  const [mapError, setMapError] = useState(false);
  const [expandedGrants, setExpandedGrants] = useState<Record<string, boolean>>({});

  const nextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const goToStep = (stepIndex: number) => {
    setCurrentStep(stepIndex);
  };

  const toggleGrantExpansion = (grantId: string) => {
    setExpandedGrants(prev => ({
      ...prev,
      [grantId]: !prev[grantId]
    }));
  };

  // Initialize map
  useEffect(() => {
    if (map.current || !mapContainer.current) return;

    console.log('Initializing MapLibre GL map...');
    
    try {
      map.current = new maplibregl.Map({
        container: mapContainer.current,
        style: {
          version: 8,
          sources: {
            'osm': {
              type: 'raster',
              tiles: ['https://tile.openstreetmap.org/{z}/{x}/{y}.png'],
              tileSize: 256,
              attribution: '© OpenStreetMap contributors'
            }
          },
          layers: [
            {
              id: 'osm',
              type: 'raster',
              source: 'osm'
            }
          ]
        },
        center: [-95.948021, 36.738068], // Bartlesville, OK area
        zoom: 16,
        pitch: 45,
        bearing: -15,
        failIfMajorPerformanceCaveat: false
      });

      map.current.on('load', () => {
        if (!map.current) return;
        
        try {
          console.log('Map loaded successfully, adding layers...');
          
          // Add property data source
          map.current.addSource('properties', {
            type: 'geojson',
            data: propertyData
          });

          // Add tax parcel vector tiles
          map.current.addSource('tax-parcels', {
            type: 'vector',
            tiles: ['https://vectortileservices3.arcgis.com/GVgbJbqm8hXASVYi/arcgis/rest/services/LA_County_Parcels/VectorTileServer/tile/{z}/{y}/{x}.pbf'],
            minzoom: 10,
            maxzoom: 18,
            attribution: '© County Tax Assessor Office'
          });

          // Add parcel fill layer
          map.current.addLayer({
            id: 'parcels-fill',
            type: 'fill',
            source: 'tax-parcels',
            'source-layer': 'Parcels',
            minzoom: 12,
            paint: {
              'fill-color': [
                'case',
                ['==', ['get', 'UseType'], 'Residential'], '#E8E191',
                ['==', ['get', 'UseType'], 'Commercial'], '#E580A2',
                ['==', ['get', 'UseType'], 'Government'], '#79E284',
                ['==', ['get', 'UseType'], 'Industrial'], '#C080E5',
                ['==', ['get', 'UseType'], 'Institutional'], '#80BBE5',
                '#D4E6F1'
              ],
              'fill-opacity': [
                'interpolate',
                ['linear'],
                ['zoom'],
                12, 0.3,
                16, 0.6
              ]
            }
          });

          // Add parcel outline layer
          map.current.addLayer({
            id: 'parcels-outline',
            type: 'line',
            source: 'tax-parcels',
            'source-layer': 'Parcels',
            minzoom: 13,
            paint: {
              'line-color': '#2C3E50',
              'line-width': [
                'interpolate',
                ['linear'],
                ['zoom'],
                13, 0.5,
                18, 2
              ],
              'line-opacity': 0.8
            }
          });

          // Add property fill layer with higher visibility
          map.current.addLayer({
            id: 'property-fill',
            type: 'fill',
            source: 'properties',
            paint: {
              'fill-color': '#1fb6b2',
              'fill-opacity': 0.6
            }
          });

          // Add property outline layer
          map.current.addLayer({
            id: 'property-outline',
            type: 'line',
            source: 'properties',
            paint: {
              'line-color': '#1fb6b2',
              'line-width': 4,
              'line-opacity': 1
            }
          });

          // Add animated highlight layer
          map.current.addLayer({
            id: 'property-highlight',
            type: 'line',
            source: 'properties',
            paint: {
              'line-color': '#FF6B35',
              'line-width': 8,
              'line-opacity': 1
            }
          });

          // Add parcel interaction handlers
          map.current.on('click', 'parcels-fill', (e) => {
            if (e.features && e.features.length > 0 && map.current) {
              const feature = e.features[0];
              const props = feature.properties;
              
              new maplibregl.Popup()
                .setLngLat(e.lngLat)
                .setHTML(`
                  <div class="text-sm">
                    <h3 class="font-bold text-primary mb-2">Parcel Information</h3>
                    <p><strong>Parcel ID:</strong> ${props?.APN || 'N/A'}</p>
                    <p><strong>Use Type:</strong> ${props?.UseType || 'Mixed'}</p>
                    <p><strong>Assessed Value:</strong> $${props?.AssessedValue?.toLocaleString() || 'N/A'}</p>
                    <p><strong>Lot Size:</strong> ${props?.LotSizeAcres || 'N/A'} acres</p>
                  </div>
                `)
                .addTo(map.current);
            }
          });

          // Change cursor on hover
          map.current.on('mouseenter', 'parcels-fill', () => {
            if (map.current) {
              map.current.getCanvas().style.cursor = 'pointer';
            }
          });

          map.current.on('mouseleave', 'parcels-fill', () => {
            if (map.current) {
              map.current.getCanvas().style.cursor = '';
            }
          });

          setMapLoaded(true);
          setMapError(false);

          // Start animation
          animateHighlight();
        } catch (layerError) {
          console.warn('Error adding map layers:', layerError);
          setMapError(true);
        }
      });

      map.current.on('error', (e) => {
        console.warn('Map error:', e);
        // Check if it's a WebGL error and try fallback
        if (e.error && e.error.message && e.error.message.includes('WebGL')) {
          console.log('WebGL not supported, showing map fallback...');
          setMapError(true);
        } else {
          setMapError(true);
        }
      });

      // Add a timeout to catch initialization failures
      setTimeout(() => {
        if (map.current && !mapLoaded && !mapError) {
          console.log('Map initialization timeout, showing fallback...');
          setMapError(true);
        }
      }, 5000);

    } catch (initError) {
      console.warn('Error initializing map:', initError);
      setMapError(true);
    }

    return () => {
      if (map.current) {
        map.current.remove();
        map.current = null;
      }
    };
  }, []);

  // Animate property highlight
  const animateHighlight = () => {
    if (!map.current || !mapLoaded) return;

    let opacity = 1;
    let increasing = false;

    const animate = () => {
      if (!map.current) return;

      if (increasing) {
        opacity += 0.02;
        if (opacity >= 1) increasing = false;
      } else {
        opacity -= 0.02;
        if (opacity <= 0.3) increasing = true;
      }

      map.current.setPaintProperty('property-highlight', 'line-opacity', opacity);
      requestAnimationFrame(animate);
    };

    animate();
  };

  // Handle step changes - update map view
  useEffect(() => {
    if (!map.current || !mapLoaded) return;

    const stepActions = [
      () => {
        // Step 1: Focus on the property - 501 S Bucy Ave area
        map.current?.flyTo({
          center: [-95.948021, 36.738068],
          zoom: 17,
          pitch: 45,
          bearing: -15,
          duration: 1000
        });
      },
      () => {
        // Step 2: Zoom out slightly to show context
        map.current?.flyTo({
          center: [-95.948021, 36.738068],
          zoom: 16,
          pitch: 30,
          bearing: 0,
          duration: 1000
        });
      },
      () => {
        // Step 3: Show neighborhood view for partnerships
        map.current?.flyTo({
          center: [-95.950, 36.740],
          zoom: 15,
          pitch: 20,
          bearing: 15,
          duration: 1000
        });
      },
      () => {
        // Step 4: Return to property focus for progress tracking
        map.current?.flyTo({
          center: [-95.948021, 36.738068],
          zoom: 17,
          pitch: 60,
          bearing: -30,
          duration: 1000
        });
      },
      () => {
        // Step 5: District overview for reporting
        map.current?.flyTo({
          center: [-95.945, 36.742],
          zoom: 14,
          pitch: 0,
          bearing: 0,
          duration: 1000
        });
      }
    ];

    stepActions[currentStep]();
  }, [currentStep, mapLoaded]);

  const steps = getSteps(expandedGrants, toggleGrantExpansion);

  return (
    <section className="py-20 px-6 bg-[#f4efea]" id="collective-impact">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">
            See Our Solutions in Action
          </h2>
          <p className="text-xl text-primary/80 max-w-3xl mx-auto">
            Follow this interactive walkthrough to see how community leaders use our platform to identify opportunities, secure funding, and track impact.
          </p>
        </div>

        <div className="relative max-w-5xl mx-auto bg-gradient-to-br from-[#f4efea]/90 to-[#ded6cf]/70 rounded-3xl p-8 md:p-14 shadow-2xl">
          <div className="flex justify-between items-start gap-6 flex-wrap mb-10">
            <div>
              <div className="font-semibold text-primary/75 uppercase text-sm tracking-wider mb-2">
                Step {currentStep + 1} of {steps.length}
              </div>
              <h3 className="text-3xl md:text-4xl font-bold text-primary mb-4">
                {steps[currentStep].title}
              </h3>
              <p className="text-lg text-primary/80">
                {steps[currentStep].description}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
            {/* Interactive Map */}
            <div className="lg:col-span-2 relative rounded-3xl overflow-hidden min-h-[420px]">
              {mapError ? (
                <div className="w-full h-full min-h-[420px] bg-gradient-to-br from-teal-50 to-blue-100 relative overflow-hidden">
                  {/* Static Map Background */}
                  <div className="absolute inset-0 opacity-30">
                    <svg viewBox="0 0 400 300" className="w-full h-full">
                      {/* Grid lines */}
                      <defs>
                        <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                          <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#059669" strokeWidth="0.5"/>
                        </pattern>
                      </defs>
                      <rect width="400" height="300" fill="url(#grid)" />
                      
                      {/* Property boundaries */}
                      <rect x="150" y="120" width="80" height="60" fill="#1fb6b2" fillOpacity="0.6" stroke="#1fb6b2" strokeWidth="3"/>
                      <rect x="100" y="100" width="40" height="40" fill="#E8E191" fillOpacity="0.5" stroke="#666" strokeWidth="1"/>
                      <rect x="250" y="100" width="50" height="50" fill="#E580A2" fillOpacity="0.5" stroke="#666" strokeWidth="1"/>
                      <rect x="120" y="200" width="60" height="40" fill="#79E284" fillOpacity="0.5" stroke="#666" strokeWidth="1"/>
                      
                      {/* Roads */}
                      <line x1="0" y1="150" x2="400" y2="150" stroke="#888" strokeWidth="4"/>
                      <line x1="200" y1="0" x2="200" y2="300" stroke="#888" strokeWidth="3"/>
                      
                      {/* Labels */}
                      <text x="190" y="155" fontSize="12" fill="#1fb6b2" fontWeight="bold" textAnchor="middle">416 S Bucy Ave</text>
                      <text x="120" y="135" fontSize="10" fill="#666">Residential</text>
                      <text x="275" y="130" fontSize="10" fill="#666">Commercial</text>
                      <text x="150" y="225" fontSize="10" fill="#666">Government</text>
                    </svg>
                  </div>
                  
                  {/* Map Content Overlay */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="bg-white/95 backdrop-blur-sm p-6 rounded-xl text-center max-w-md shadow-lg border border-teal-200">
                      <div className="text-4xl mb-4">🏘️</div>
                      <div className="font-bold text-primary mb-3">Bartlesville, OK - Tax Assessor Map</div>
                      <div className="text-sm text-primary/80 mb-4">
                        Interactive property boundaries with tax assessor data showing residential, commercial, and government parcels.
                      </div>
                      <div className="grid grid-cols-2 gap-3 text-xs">
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 bg-yellow-200 border border-yellow-400 rounded"></div>
                          <span>Residential</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 bg-pink-200 border border-pink-400 rounded"></div>
                          <span>Commercial</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 bg-green-200 border border-green-400 rounded"></div>
                          <span>Government</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 bg-teal-400 border border-teal-600 rounded"></div>
                          <span>Target Property</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Animated Highlight */}
                  <div className="absolute" style={{left: '37%', top: '40%', width: '20%', height: '20%'}}>
                    <div className="w-full h-full border-4 border-orange-400 rounded animate-pulse"></div>
                  </div>
                </div>
              ) : (
                <div 
                  ref={mapContainer}
                  className="w-full h-full min-h-[420px]"
                  data-testid="interactive-map"
                />
              )}
              
              {/* Map Controls Overlay */}
              {!mapError && (
                <div className="absolute top-4 right-4 bg-white/90 p-3 rounded-lg shadow-lg text-sm text-primary">
                  <div className="font-semibold">Map Controls</div>
                  <div className="text-xs mt-1">Drag to pan • Scroll to zoom</div>
                </div>
              )}

              {/* Instructional Tooltip */}
              <div className="absolute bottom-6 left-6 bg-white/95 text-primary p-4 px-5 rounded-xl font-semibold shadow-xl max-w-xs">
                <div className="text-sm font-bold mb-1">
                  {currentStep === 0 && "🎯 Lot A-101 Selected"}
                  {currentStep === 1 && "💰 Funding Analysis Complete"}
                  {currentStep === 2 && "📅 AI Planning Generated"}
                  {currentStep === 3 && "👥 Team Assembly Ready"}
                  {currentStep === 4 && "📈 Vision Plan Connected"}
                </div>
                <div className="text-xs">
                  {steps[currentStep].description}
                </div>
              </div>
            </div>

            {/* Right Panel - Consolidated Information */}
            <div className="bg-white/90 rounded-2xl p-8 flex flex-col gap-6 shadow-xl">
              {/* Step Details */}
              <div className="border-b pb-4">
                {steps[currentStep].mapOverlay}
              </div>
              
              {/* Additional Information */}
              <div>
                {steps[currentStep].rightPanel}
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex justify-between items-center flex-wrap gap-4">
            <div className="flex gap-4">
              <button
                onClick={prevStep}
                disabled={currentStep === 0}
                className="px-6 py-3 rounded-full font-semibold bg-primary/10 text-primary disabled:opacity-40 disabled:cursor-not-allowed hover:bg-primary/20 transition-all duration-300 hover:-translate-y-1"
                data-testid="button-prev-step"
              >
                Previous
              </button>
              <button
                onClick={nextStep}
                disabled={currentStep === steps.length - 1}
                className="px-6 py-3 rounded-full font-semibold bg-primary text-white disabled:opacity-40 disabled:cursor-not-allowed hover:bg-primary/90 transition-all duration-300 hover:-translate-y-1"
                data-testid="button-next-step"
              >
                Next Step
              </button>
            </div>
            
            {/* Dots Navigation */}
            <div className="flex gap-2.5">
              {steps.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToStep(index)}
                  className={`w-3.5 h-3.5 rounded-full transition-all duration-300 ${
                    index === currentStep 
                      ? 'bg-teal-600 scale-125' 
                      : 'bg-primary/25 hover:bg-primary/50'
                  }`}
                  data-testid={`nav-dot-${index}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}