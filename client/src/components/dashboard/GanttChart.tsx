import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface GanttChartProps {
  selectedProject: { projectId: string; timelineType: string } | null;
}

export function GanttChart({ selectedProject }: GanttChartProps) {
  const tasks = [
    { id: "1", name: "Project Planning", duration: "2 weeks", progress: 100, status: "Complete" },
    { id: "2", name: "Site Preparation", duration: "4 weeks", progress: 75, status: "In Progress" },
    { id: "3", name: "Construction Phase 1", duration: "8 weeks", progress: 25, status: "In Progress" },
    { id: "4", name: "Construction Phase 2", duration: "6 weeks", progress: 0, status: "Pending" },
    { id: "5", name: "Final Inspection", duration: "1 week", progress: 0, status: "Pending" }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Complete": return "default";
      case "In Progress": return "destructive";
      case "Pending": return "secondary";
      default: return "secondary";
    }
  };

  return (
    <div className="flex-1 overflow-auto">
      <div className="p-6 space-y-6">
        <h1 className="text-3xl font-bold text-primary">
          Timeline {selectedProject ? `- Project ${selectedProject.projectId}` : ""}
        </h1>
        
        <Card>
          <CardHeader>
            <CardTitle>Project Timeline</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {tasks.map((task) => (
                <div key={task.id} className="border border-border rounded-lg p-4" data-testid={`task-${task.id}`}>
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-medium">{task.name}</h4>
                    <div className="flex items-center space-x-2">
                      <Badge variant={getStatusColor(task.status)}>
                        {task.status}
                      </Badge>
                      <span className="text-sm text-muted-foreground">{task.duration}</span>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Progress</span>
                      <span className="font-medium">{task.progress}%</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div 
                        className="bg-primary h-2 rounded-full transition-all" 
                        style={{ width: `${task.progress}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}