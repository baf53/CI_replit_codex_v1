import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Calendar, DollarSign, Users } from "lucide-react";

interface ProjectsProps {
  selectedProject: { projectId: string; timelineType: string } | null;
  onClearProject: () => void;
}

export function Projects({ selectedProject, onClearProject }: ProjectsProps) {
  const projectDetails = {
    "1": {
      name: "Downtown Revitalization",
      status: "Active",
      budget: "$850,000",
      timeline: "18 months",
      team: 12,
      description: "Comprehensive downtown area improvement including housing rehabilitation and commercial development."
    }
  };

  const project = selectedProject ? projectDetails[selectedProject.projectId as keyof typeof projectDetails] : null;

  return (
    <div className="flex-1 overflow-auto">
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            {selectedProject && (
              <Button 
                variant="ghost" 
                size="sm"
                onClick={onClearProject}
                data-testid="button-back-to-projects"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Projects
              </Button>
            )}
            <h1 className="text-3xl font-bold text-primary">
              {selectedProject && project ? project.name : "Projects"}
            </h1>
          </div>
          <Button data-testid="button-new-project">New Project</Button>
        </div>

        {selectedProject && project ? (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Budget</p>
                      <p className="text-2xl font-bold text-foreground">{project.budget}</p>
                    </div>
                    <DollarSign className="h-8 w-8 text-green-600" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Timeline</p>
                      <p className="text-2xl font-bold text-foreground">{project.timeline}</p>
                    </div>
                    <Calendar className="h-8 w-8 text-blue-600" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Team Size</p>
                      <p className="text-2xl font-bold text-foreground">{project.team}</p>
                    </div>
                    <Users className="h-8 w-8 text-purple-600" />
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Project Overview</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground" data-testid="text-project-description">
                  {project.description}
                </p>
                <div className="mt-4">
                  <Badge variant="secondary" data-testid="badge-project-status">
                    {project.status}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Object.entries(projectDetails).map(([id, proj]) => (
              <Card key={id} className="hover:shadow-lg transition-shadow" data-testid={`project-card-${id}`}>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    {proj.name}
                    <Badge variant="secondary">{proj.status}</Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">
                    {proj.description}
                  </p>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Budget:</span>
                      <span className="font-medium">{proj.budget}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Timeline:</span>
                      <span className="font-medium">{proj.timeline}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}