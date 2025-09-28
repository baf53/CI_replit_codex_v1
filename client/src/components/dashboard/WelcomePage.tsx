import { Button } from "@/components/ui/button";

interface WelcomePageProps {
  onStartDemo: () => void;
  onSkip: () => void;
}

export function WelcomePage({ onStartDemo, onSkip }: WelcomePageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 to-primary/10 flex items-center justify-center p-6">
      <div className="max-w-2xl mx-auto text-center space-y-8">
        <div className="space-y-4">
          <h1 className="text-4xl md:text-5xl font-bold text-primary">
            Welcome to Collective Impact
          </h1>
          <p className="text-xl text-muted-foreground max-w-xl mx-auto">
            Your comprehensive platform for community development, funding strategy, and impact tracking.
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button 
            onClick={onStartDemo} 
            size="lg"
            className="px-8"
            data-testid="button-start-demo"
          >
            Start Demo
          </Button>
          <Button 
            onClick={onSkip} 
            variant="outline" 
            size="lg"
            className="px-8"
            data-testid="button-skip-welcome"
          >
            Skip Introduction
          </Button>
        </div>
      </div>
    </div>
  );
}