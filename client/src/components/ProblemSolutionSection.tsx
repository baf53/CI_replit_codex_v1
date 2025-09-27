import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { AlertTriangle, Clock, FileX, Users2, CheckCircle, Lightbulb, Shield, TrendingUp } from "lucide-react";

const problems = [
  {
    icon: AlertTriangle,
    title: "Funding Instability",
    description: "Grants end without renewal plans, leaving projects in limbo"
  },
  {
    icon: FileX,
    title: "Compliance Burden", 
    description: "Complex regulations and missed deadlines drain resources"
  },
  {
    icon: Clock,
    title: "Administrative Overload",
    description: "Leaders spend more time on paperwork than community building"
  },
  {
    icon: Users2,
    title: "Donor Dependencies",
    description: "External priorities override community needs and autonomy"
  }
];

const solutions = [
  {
    icon: CheckCircle,
    title: "Predictable Growth",
    description: "Multi-year funding strategies and early opportunity alerts"
  },
  {
    icon: Shield,
    title: "Compliance Confidence",
    description: "AI-powered guidance prevents costly mistakes and delays"
  },
  {
    icon: Lightbulb,
    title: "Strategic Focus",
    description: "Automated admin tasks free up time for community impact"
  },
  {
    icon: TrendingUp,
    title: "Community Control",
    description: "Professional tools to communicate your vision effectively"
  }
];

export default function ProblemSolutionSection() {
  const handleLearnMoreClick = () => {
    console.log('Learn more about solutions clicked');
  };

  return (
    <section className="py-24 bg-muted/20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Problem Section */}
        <div className="mb-20">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              The challenges facing community leaders
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              A local nonprofit wins a federal grant—but now juggles spreadsheets, deadlines, 
              and unclear roles. Progress stalls, community goals fall behind.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {problems.map((problem, index) => {
              const IconComponent = problem.icon;
              return (
                <Card key={index} className="p-6 text-center">
                  <div className="flex flex-col items-center space-y-4">
                    <div className="p-3 rounded-lg bg-destructive/10">
                      <IconComponent className="w-6 h-6 text-destructive" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-card-foreground mb-2">
                        {problem.title}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {problem.description}
                      </p>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Solution Section */}
        <div>
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              Our approach: Empower, don't replace
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              We believe in strengthening community leadership, not creating dependency. 
              Our tools amplify your expertise while respecting your autonomy.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {solutions.map((solution, index) => {
              const IconComponent = solution.icon;
              return (
                <Card key={index} className="p-6 text-center hover-elevate cursor-pointer">
                  <div className="flex flex-col items-center space-y-4">
                    <div className="p-3 rounded-lg bg-primary/10">
                      <IconComponent className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-card-foreground mb-2">
                        {solution.title}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {solution.description}
                      </p>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>

          {/* Call to Action */}
          <div className="text-center">
            <Button 
              size="lg"
              onClick={handleLearnMoreClick}
              className="px-8"
              data-testid="button-learn-solutions"
            >
              See Our Solutions in Action
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}