import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export function CommunityVisionPlan() {
  return (
    <div className="flex-1 overflow-auto">
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-primary">Community Vision Plan</h1>
          <Button data-testid="button-edit-vision">Edit Vision</Button>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Vision Statement</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-lg text-muted-foreground" data-testid="text-vision-statement">
              To create a thriving, inclusive community where every resident has access to quality housing, 
              economic opportunities, and essential services that promote health, education, and wellbeing.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Strategic Goals</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { title: "Housing Development", status: "In Progress", progress: 65 },
                { title: "Economic Development", status: "Planning", progress: 25 },
                { title: "Infrastructure Improvement", status: "Active", progress: 80 },
                { title: "Community Engagement", status: "Ongoing", progress: 90 }
              ].map((goal, index) => (
                <div key={index} className="p-4 border border-border rounded-lg" data-testid={`goal-${index}`}>
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-medium">{goal.title}</h3>
                    <Badge variant="secondary">{goal.status}</Badge>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div 
                      className="bg-primary h-2 rounded-full" 
                      style={{ width: `${goal.progress}%` }}
                    ></div>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">{goal.progress}% Complete</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}