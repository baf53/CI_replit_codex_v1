import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  TrendingUp, 
  DollarSign, 
  Users, 
  MapPin,
  Calendar,
  CheckCircle
} from "lucide-react";
import RecommendationEngine from "../RecommendationEngine";
import PriorityTaskSummary from "./PriorityTaskSummary";
import TeamAssignmentOverview from "./TeamAssignmentOverview";
import RecentlyCompleted from "./RecentlyCompleted";
import "../../styles/dashboard-bottom.css";

interface DashboardProps {
  onNavigateToView?: (view: string) => void;
}

export function Dashboard({ onNavigateToView }: DashboardProps) {
  const stats = [
    { 
      title: "Active Projects", 
      value: "12", 
      change: "+3 this month",
      icon: MapPin,
      color: "text-blue-600"
    },
    { 
      title: "Total Funding", 
      value: "$2.4M", 
      change: "+$400K this quarter",
      icon: DollarSign,
      color: "text-green-600"
    },
    { 
      title: "Community Partners", 
      value: "48", 
      change: "+8 new partners",
      icon: Users,
      color: "text-purple-600"
    },
    { 
      title: "Impact Score", 
      value: "92%", 
      change: "+5% improvement",
      icon: TrendingUp,
      color: "text-orange-600"
    }
  ];

  const recentActivity = [
    { title: "Grant application submitted", project: "Downtown Revitalization", time: "2 hours ago" },
    { title: "New partnership formed", project: "Youth Housing Initiative", time: "1 day ago" },
    { title: "Compliance milestone reached", project: "Green Infrastructure", time: "3 days ago" },
    { title: "Funding milestone achieved", project: "Community Center", time: "1 week ago" }
  ];

  return (
    <div className="flex-1 overflow-auto">
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-primary">Dashboard</h1>
          <Badge variant="secondary" className="text-sm">
            Demo Mode
          </Badge>
        </div>

        {/* Place the engine at the front/top of the dashboard */}
        <RecommendationEngine onNavigateToView={onNavigateToView} />

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <Card key={index} data-testid={`stat-card-${index}`}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">
                      {stat.title}
                    </p>
                    <p className="text-2xl font-bold text-foreground">
                      {stat.value}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {stat.change}
                    </p>
                  </div>
                  <stat.icon className={`h-8 w-8 ${stat.color}`} />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Recent Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Calendar className="h-5 w-5 mr-2" />
                Recent Activity
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivity.map((activity, index) => (
                  <div key={index} className="flex items-start space-x-3" data-testid={`activity-${index}`}>
                    <CheckCircle className="h-4 w-4 text-green-600 mt-1" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-foreground">
                        {activity.title}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {activity.project}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {activity.time}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="p-3 border border-border rounded-lg hover:bg-muted/50 cursor-pointer" data-testid="quick-action-project">
                  <h4 className="font-medium">Create New Project</h4>
                  <p className="text-sm text-muted-foreground">Start a new community development project</p>
                </div>
                <div className="p-3 border border-border rounded-lg hover:bg-muted/50 cursor-pointer" data-testid="quick-action-grant">
                  <h4 className="font-medium">Apply for Grant</h4>
                  <p className="text-sm text-muted-foreground">Find and apply for funding opportunities</p>
                </div>
                <div className="p-3 border border-border rounded-lg hover:bg-muted/50 cursor-pointer" data-testid="quick-action-report">
                  <h4 className="font-medium">Generate Report</h4>
                  <p className="text-sm text-muted-foreground">Create impact and progress reports</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <section className="ci-bottom-grid">
          <div>
            <PriorityTaskSummary />
          </div>
          <div className="ci-bottom-row">
            <TeamAssignmentOverview />
            <RecentlyCompleted />
          </div>
        </section>
      </div>
    </div>
  );
}