import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Clock, Users, BookOpen, Video } from "lucide-react";

export function LearningTraining() {
  const courses = [
    {
      id: "1",
      title: "Grant Writing Fundamentals",
      description: "Learn the basics of effective grant proposal writing",
      duration: "4 hours",
      participants: 124,
      type: "Video Course",
      difficulty: "Beginner"
    },
    {
      id: "2",
      title: "Community Engagement Strategies", 
      description: "Best practices for meaningful community involvement",
      duration: "6 hours",
      participants: 89,
      type: "Interactive",
      difficulty: "Intermediate"
    },
    {
      id: "3",
      title: "Financial Management for CDCs",
      description: "Managing finances and budgets for community development",
      duration: "8 hours", 
      participants: 156,
      type: "Workshop",
      difficulty: "Advanced"
    }
  ];

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "Video Course": return Video;
      case "Interactive": return Users;
      case "Workshop": return BookOpen;
      default: return BookOpen;
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Beginner": return "default";
      case "Intermediate": return "secondary"; 
      case "Advanced": return "destructive";
      default: return "secondary";
    }
  };

  return (
    <div className="flex-1 overflow-auto">
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-primary">Learning & Training</h1>
          <Button data-testid="button-browse-courses">Browse All Courses</Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course) => {
            const IconComponent = getTypeIcon(course.type);
            return (
              <Card key={course.id} data-testid={`course-card-${course.id}`}>
                <CardHeader>
                  <div className="flex items-center space-x-3 mb-2">
                    <div className="h-10 w-10 bg-primary/10 rounded-lg flex items-center justify-center">
                      <IconComponent className="h-5 w-5 text-primary" />
                    </div>
                    <Badge variant={getDifficultyColor(course.difficulty)}>
                      {course.difficulty}
                    </Badge>
                  </div>
                  <CardTitle className="text-lg">{course.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground">
                    {course.description}
                  </p>

                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center space-x-2">
                      <Clock className="h-4 w-4 text-muted-foreground" />
                      <span>{course.duration}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Users className="h-4 w-4 text-muted-foreground" />
                      <span>{course.participants} enrolled</span>
                    </div>
                  </div>

                  <div>
                    <Badge variant="outline">{course.type}</Badge>
                  </div>

                  <Button className="w-full" data-testid={`button-enroll-${course.id}`}>
                    Enroll Now
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}