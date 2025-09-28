import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface LoginPageProps {
  onLogin: () => void;
  onSkip: () => void;
}

export function LoginPage({ onLogin, onSkip }: LoginPageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 to-primary/10 flex items-center justify-center p-6">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl text-primary">Sign In</CardTitle>
          <p className="text-muted-foreground">
            Access your Collective Impact dashboard
          </p>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input 
                id="email" 
                type="email" 
                placeholder="your@email.com"
                data-testid="input-email"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input 
                id="password" 
                type="password" 
                placeholder="Enter your password"
                data-testid="input-password"
              />
            </div>
          </div>
          
          <div className="space-y-3">
            <Button 
              onClick={onLogin} 
              className="w-full"
              data-testid="button-login"
            >
              Sign In
            </Button>
            <Button 
              onClick={onSkip} 
              variant="outline" 
              className="w-full"
              data-testid="button-skip-login"
            >
              Continue as Demo User
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}