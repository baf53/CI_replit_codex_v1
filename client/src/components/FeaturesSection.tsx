import { Card } from "@/components/ui/card";
import { 
  DollarSign, 
  MapPin, 
  CheckCircle, 
  BarChart3, 
  Users, 
  FileText,
  Brain,
  Target
} from "lucide-react";

const features = [
  {
    icon: DollarSign,
    title: "Funding Strategy Dashboard",
    description: "Track grants, deadlines, and funding sources. Get AI-powered recommendations for new opportunities that match your community's needs."
  },
  {
    icon: MapPin,
    title: "Land-Use & Property Mapping",
    description: "Interactive maps with zoning data, property information, and development opportunities. Visualize your community's potential."
  },
  {
    icon: Brain,
    title: "AI-Powered Compliance",
    description: "Never miss a deadline or requirement. Smart reminders and guidance help you navigate complex regulations with confidence."
  },
  {
    icon: Users,
    title: "Donor & Board Engagement",
    description: "Manage relationships, track communications, and maintain community autonomy while building lasting partnerships."
  },
  {
    icon: FileText,
    title: "Vision Plan Generator",
    description: "Create professional strategic plans and reports. Download presentation-ready materials for board meetings and city council."
  },
  {
    icon: BarChart3,
    title: "Impact Dashboard",
    description: "Communicate outcomes with compelling visuals. Track progress and demonstrate community impact to stakeholders."
  },
  {
    icon: Target,
    title: "Case Study Library",
    description: "Access templates, best practices, and success stories from communities like yours. Learn from proven strategies."
  },
  {
    icon: CheckCircle,
    title: "Modular & Scalable",
    description: "Start simple for small nonprofits, grow to city-wide initiatives. Pay only for what you need, expand as you succeed."
  }
];

export default function FeaturesSection() {
  const handleFeatureClick = (title: string) => {
    console.log(`Feature clicked: ${title}`);
  };

  return (
    <section id="features" className="py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
            Everything you need to build stronger neighborhoods
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            From funding strategy to impact reporting, our platform gives community leaders 
            the tools to scale affordable housing and revitalization projects with confidence.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <Card 
                key={index}
                className="p-6 hover-elevate cursor-pointer transition-all duration-300"
                onClick={() => handleFeatureClick(feature.title)}
                data-testid={`feature-card-${index}`}
              >
                <div className="flex flex-col items-start space-y-4">
                  <div className="p-3 rounded-lg bg-primary/10">
                    <IconComponent className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-card-foreground mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <p className="text-muted-foreground mb-4">
            See how these tools work together in a personalized demo
          </p>
          <div className="inline-flex items-center space-x-2 text-primary font-medium hover:text-primary/80 transition-colors cursor-pointer" 
               onClick={() => console.log('Schedule demo clicked')}
               data-testid="link-schedule-demo">
            <span>Schedule a Demo</span>
            <span className="text-lg">→</span>
          </div>
        </div>
      </div>
    </section>
  );
}