import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin, Plus } from "lucide-react";

interface MapViewProps {
  onNavigateToProject: (projectId: string, timelineType: string) => void;
}

export function MapView({ onNavigateToProject }: MapViewProps) {
  const projects = [
    { id: "1", name: "Downtown Revitalization", type: "cdbg-rehab", lat: 36.744, lng: -95.961 },
    { id: "2", name: "Youth Housing Initiative", type: "home-construction", lat: 36.745, lng: -95.962 },
    { id: "3", name: "Green Infrastructure", type: "home-dpa", lat: 36.743, lng: -95.960 }
  ];

  return (
    <div className="flex-1 overflow-auto">
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-primary">Map View</h1>
          <Button data-testid="button-add-project">
            <Plus className="h-4 w-4 mr-2" />
            Add Project
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <Card className="h-96">
              <CardContent className="p-0 h-full">
                <div className="h-full bg-muted rounded-lg flex items-center justify-center" data-testid="map-container">
                  <div className="text-center">
                    <MapPin className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-lg font-medium text-muted-foreground">Interactive Map</p>
                    <p className="text-sm text-muted-foreground">
                      Project locations and area boundaries
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div>
            <Card>
              <CardHeader>
                <CardTitle>Active Projects</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {projects.map((project) => (
                    <div 
                      key={project.id} 
                      className="p-3 border border-border rounded-lg hover:bg-muted/50 cursor-pointer"
                      onClick={() => onNavigateToProject(project.id, project.type)}
                      data-testid={`project-${project.id}`}
                    >
                      <h4 className="font-medium">{project.name}</h4>
                      <p className="text-sm text-muted-foreground capitalize">
                        {project.type.replace('-', ' ')}
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}