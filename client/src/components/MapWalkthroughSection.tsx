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
        id: "lot-416",
        name: "416 S Bucy Ave Area",
        district: "West Side Community District",
        income_level: "Moderate",
        housing_type: "Community Development Zone",
        grants: ["Rural Development Program", "Community Block Grant"]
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

const steps = [
  {
    title: 'Identify the Lot & View Eligibility',
    description: 'Select a property or lot for development or rehab, then instantly review eligibility insights.',
    mapOverlay: (
      <>
        <h3>416 S Bucy Ave • West Side Community District</h3>
        <dl className="grid grid-cols-[auto_1fr] gap-2 gap-x-4 m-0">
          <dt className="font-semibold text-primary/75 uppercase text-xs tracking-wider">Income Level</dt>
          <dd className="m-0 font-semibold text-base">
            <span className="text-teal-600 font-bold">Moderate (Teal)</span>
          </dd>
          <dt className="font-semibold text-primary/75 uppercase text-xs tracking-wider">Housing Type</dt>
          <dd className="m-0 font-semibold text-base">🏘️ Mixed-use Residential</dd>
          <dt className="font-semibold text-primary/75 uppercase text-xs tracking-wider">Potential Grants</dt>
          <dd className="m-0 font-semibold text-base">🏷️ Housing Rehab Program</dd>
        </dl>
        <div className="flex gap-4 mt-4 flex-wrap text-sm">
          <span className="inline-flex items-center gap-2">
            <span className="w-3.5 h-3.5 bg-yellow-500 rounded-full"></span>
            Low Income
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="w-3.5 h-3.5 bg-teal-600 rounded-full"></span>
            Moderate Income
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="w-3.5 h-3.5 bg-primary rounded-full"></span>
            High Opportunity
          </span>
        </div>
      </>
    ),
    rightPanel: (
      <>
        <h3 className="m-0 text-xl">Example Funding Source</h3>
        <ul className="list-none p-0 m-0 grid gap-3">
          <li className="p-3 px-4 rounded-xl bg-teal-600/10 font-semibold text-primary flex justify-between items-center">
            Housing Rehab Program
            <span>🏷️</span>
          </li>
        </ul>
        <div className="text-sm text-primary/75 flex gap-3 items-start">
          {aiIcon()}
          <span>AI note: Eligibility details appear instantly so your team can decide if the lot is a fit.</span>
        </div>
      </>
    )
  },
  {
    title: 'Review Funding & Grant Opportunities',
    description: 'See matching funding sources and grants available for this specific property.',
    mapOverlay: (
      <>
        <h3>Available Funding Sources</h3>
        <ul className="list-none p-0 m-0 grid gap-2 font-semibold text-primary">
          <li>Community Development Block Grant</li>
          <li>Low-Income Housing Tax Credits</li>
          <li>Historic Preservation Tax Credits</li>
        </ul>
      </>
    ),
    rightPanel: (
      <>
        <h3 className="m-0 text-xl">Funding Analysis</h3>
        <div className="grid gap-4">
          <div className="bg-white p-4 rounded-xl shadow-sm">
            <h4 className="m-0 mb-2 text-base">CDBG Eligibility</h4>
            <div className="h-2 bg-primary/10 rounded-full overflow-hidden">
              <span className="block h-full bg-gradient-to-r from-teal-600 to-blue-700 rounded-full" style={{width: '85%'}}></span>
            </div>
          </div>
          <div className="bg-white p-4 rounded-xl shadow-sm">
            <h4 className="m-0 mb-2 text-base">LIHTC Match</h4>
            <div className="h-2 bg-primary/10 rounded-full overflow-hidden">
              <span className="block h-full bg-gradient-to-r from-teal-600 to-blue-700 rounded-full" style={{width: '72%'}}></span>
            </div>
          </div>
        </div>
      </>
    )
  },
  {
    title: 'Connect with Partners',
    description: 'Find and connect with community partners, contractors, and stakeholders.',
    mapOverlay: (
      <>
        <h3>Community Network</h3>
        <div className="grid grid-cols-2 gap-4 text-center mt-4">
          <div className="bg-white rounded-xl p-4 shadow-sm flex flex-col gap-1">
            <strong className="text-sm">Housing Authority</strong>
            <span className="text-xs text-primary/75">Active Partner</span>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm flex flex-col gap-1">
            <strong className="text-sm">Local CDC</strong>
            <span className="text-xs text-primary/75">New Connection</span>
          </div>
        </div>
      </>
    ),
    rightPanel: (
      <>
        <h3 className="m-0 text-xl">Partnership Network</h3>
        <div className="flex flex-col gap-3">
          <div className="bg-teal-600/12 border-l-4 border-teal-600 p-3 px-4 rounded-lg text-primary text-sm">
            3 active partnerships in your district
          </div>
          <div className="bg-teal-600/12 border-l-4 border-teal-600 p-3 px-4 rounded-lg text-primary text-sm">
            2 new partner recommendations
          </div>
        </div>
      </>
    )
  },
  {
    title: 'Track Progress & Impact',
    description: 'Monitor development milestones and measure community impact over time.',
    mapOverlay: (
      <>
        <h3>Project Progress</h3>
        <div className="flex flex-col gap-2 text-sm mt-4">
          <div>✅ Site Assessment Complete</div>
          <div>🔄 Permits in Progress</div>
          <div>⏳ Construction Pending</div>
          <div>⏳ Community Benefits Tracking</div>
        </div>
      </>
    ),
    rightPanel: (
      <>
        <h3 className="m-0 text-xl">Impact Metrics</h3>
        <div className="grid gap-4">
          <div className="bg-white p-4 rounded-xl shadow-sm">
            <h4 className="m-0 mb-2 text-base">Jobs Created</h4>
            <div className="text-2xl font-bold text-teal-600">24</div>
          </div>
          <div className="bg-white p-4 rounded-xl shadow-sm">
            <h4 className="m-0 mb-2 text-base">Housing Units</h4>
            <div className="text-2xl font-bold text-teal-600">8</div>
          </div>
          <div className="bg-white p-4 rounded-xl shadow-sm">
            <h4 className="m-0 mb-2 text-base">Community Investment</h4>
            <div className="text-2xl font-bold text-teal-600">$2.1M</div>
          </div>
        </div>
      </>
    )
  },
  {
    title: 'Generate Reports',
    description: 'Create comprehensive reports for stakeholders, funders, and community members.',
    mapOverlay: (
      <>
        <h3>Report Dashboard</h3>
        <ul className="list-none p-0 m-0 grid gap-2 font-semibold text-primary mt-4">
          <li>📊 Impact Summary</li>
          <li>💰 Financial Report</li>
          <li>🏘️ Community Benefits</li>
          <li>📈 Progress Timeline</li>
        </ul>
      </>
    ),
    rightPanel: (
      <>
        <h3 className="m-0 text-xl">Available Reports</h3>
        <ul className="list-none p-0 m-0 grid gap-3">
          <li className="p-3 px-4 rounded-xl bg-teal-600/10 font-semibold text-primary flex justify-between items-center">
            Quarterly Impact Report
            <span>📊</span>
          </li>
          <li className="p-3 px-4 rounded-xl bg-teal-600/10 font-semibold text-primary flex justify-between items-center">
            Funder Update
            <span>💰</span>
          </li>
          <li className="p-3 px-4 rounded-xl bg-teal-600/10 font-semibold text-primary flex justify-between items-center">
            Community Newsletter
            <span>🏘️</span>
          </li>
        </ul>
        <div className="text-sm text-primary/75 flex gap-3 items-start">
          {aiIcon()}
          <span>AI note: Reports are automatically generated based on your project data and can be customized for different audiences.</span>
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

  // Initialize map
  useEffect(() => {
    if (map.current || !mapContainer.current) return;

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
        bearing: -15
      });

      map.current.on('load', () => {
        if (!map.current) return;
        
        try {
          // Add property data source
          map.current.addSource('properties', {
            type: 'geojson',
            data: propertyData
          });

          // Add property fill layer
          map.current.addLayer({
            id: 'property-fill',
            type: 'fill',
            source: 'properties',
            paint: {
              'fill-color': '#1fb6b2',
              'fill-opacity': 0.3
            }
          });

          // Add property outline layer
          map.current.addLayer({
            id: 'property-outline',
            type: 'line',
            source: 'properties',
            paint: {
              'line-color': '#1fb6b2',
              'line-width': 3,
              'line-opacity': 0.8
            }
          });

          // Add animated highlight layer
          map.current.addLayer({
            id: 'property-highlight',
            type: 'line',
            source: 'properties',
            paint: {
              'line-color': '#1fb6b2',
              'line-width': 6,
              'line-opacity': 1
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
        setMapError(true);
      });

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
                <div className="w-full h-full min-h-[420px] bg-gradient-to-b from-primary/20 to-teal-600/20 flex items-center justify-center">
                  <div className="bg-white/90 p-6 rounded-xl text-center max-w-md">
                    <div className="text-4xl mb-4">🗺️</div>
                    <div className="font-semibold text-primary mb-2">Interactive Map Preview</div>
                    <div className="text-sm text-primary/70">
                      This would display an interactive map showing property locations, 
                      funding opportunities, and community partnerships in your area.
                    </div>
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
                  {currentStep === 0 && "🎯 Property Selected"}
                  {currentStep === 1 && "💰 Analyzing Funding"}
                  {currentStep === 2 && "🤝 Finding Partners"}
                  {currentStep === 3 && "📈 Tracking Progress"}
                  {currentStep === 4 && "📊 Generating Reports"}
                </div>
                <div className="text-xs">
                  {steps[currentStep].description}
                </div>
              </div>

              {/* Property Info Overlay */}
              <div className="absolute top-6 left-6 bg-white/95 text-primary p-4 rounded-xl max-w-sm shadow-xl">
                {steps[currentStep].mapOverlay}
              </div>
            </div>

            {/* Right Panel */}
            <div className="bg-white/90 rounded-2xl p-8 flex flex-col gap-6 shadow-xl">
              {steps[currentStep].rightPanel}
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