import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface OnboardingFlowProps {
  onComplete: (projectData: { organizationName: string }) => void;
  onSkip: () => void;
}

export function OnboardingFlow({ onComplete, onSkip }: OnboardingFlowProps) {
  const [organizationName, setOrganizationName] = useState("");

  const handleComplete = () => {
    onComplete({ organizationName: organizationName || "Demo Organization" });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 to-primary/10 flex items-center justify-center p-6">
      <Card className="w-full max-w-lg">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl text-primary">Setup Your Organization</CardTitle>
          <p className="text-muted-foreground">
            Tell us about your community development work
          </p>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="orgName">Organization Name</Label>
              <Input 
                id="orgName" 
                value={organizationName}
                onChange={(e) => setOrganizationName(e.target.value)}
                placeholder="Your organization name"
                data-testid="input-organization-name"
              />
            </div>
          </div>
          
          <div className="space-y-3">
            <Button 
              onClick={handleComplete} 
              className="w-full"
              data-testid="button-complete-onboarding"
            >
              Complete Setup
            </Button>
            <Button 
              onClick={onSkip} 
              variant="outline" 
              className="w-full"
              data-testid="button-skip-onboarding"
            >
              Skip for Now
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}