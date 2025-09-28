import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { BarChart3, FileText, Download, Eye } from "lucide-react";

export function Reporting() {
  const reports = [
    {
      id: "1",
      title: "Q4 2023 Impact Report",
      type: "Impact Assessment",
      status: "Published",
      lastUpdated: "Dec 15, 2023",
      format: "PDF"
    },
    {
      id: "2",
      title: "Grant Utilization Analysis",
      type: "Financial Report",
      status: "Draft",
      lastUpdated: "Jan 8, 2024",
      format: "Excel"
    },
    {
      id: "3",
      title: "Community Engagement Metrics",
      type: "Performance Report",
      status: "In Progress",
      lastUpdated: "Jan 12, 2024",
      format: "PDF"
    },
    {
      id: "4",
      title: "Project Timeline Summary",
      type: "Progress Report",
      status: "Published",
      lastUpdated: "Jan 5, 2024",
      format: "PDF"
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Published": return "default";
      case "Draft": return "secondary";
      case "In Progress": return "outline";
      default: return "secondary";
    }
  };

  return (
    <div className="flex-1 overflow-auto">
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-primary">Reports & Analytics</h1>
          <Button data-testid="button-create-report">Create Report</Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card data-testid="metric-total-reports">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Total Reports</p>
                  <p className="text-2xl font-bold text-foreground">24</p>
                </div>
                <FileText className="h-8 w-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>

          <Card data-testid="metric-published">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Published</p>
                  <p className="text-2xl font-bold text-foreground">18</p>
                </div>
                <Eye className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>

          <Card data-testid="metric-drafts">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Drafts</p>
                  <p className="text-2xl font-bold text-foreground">4</p>
                </div>
                <FileText className="h-8 w-8 text-orange-600" />
              </div>
            </CardContent>
          </Card>

          <Card data-testid="metric-downloads">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Downloads</p>
                  <p className="text-2xl font-bold text-foreground">1,247</p>
                </div>
                <Download className="h-8 w-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Recent Reports</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {reports.map((report) => (
                <div key={report.id} className="flex items-center justify-between p-4 border border-border rounded-lg" data-testid={`report-${report.id}`}>
                  <div className="flex items-center space-x-4">
                    <div className="h-10 w-10 bg-primary/10 rounded-lg flex items-center justify-center">
                      <BarChart3 className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-medium">{report.title}</h4>
                      <p className="text-sm text-muted-foreground">{report.type}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4">
                    <div className="text-right">
                      <p className="text-sm font-medium">{report.format}</p>
                      <p className="text-xs text-muted-foreground">{report.lastUpdated}</p>
                    </div>
                    
                    <Badge variant={getStatusColor(report.status)}>
                      {report.status}
                    </Badge>
                    
                    <div className="flex space-x-2">
                      <Button size="sm" variant="outline" data-testid={`button-view-report-${report.id}`}>
                        <Eye className="h-4 w-4" />
                      </Button>
                      {report.status === "Published" && (
                        <Button size="sm" variant="outline" data-testid={`button-download-report-${report.id}`}>
                          <Download className="h-4 w-4" />
                        </Button>
                      )}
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