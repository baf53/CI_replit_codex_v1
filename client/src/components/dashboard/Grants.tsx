import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { DollarSign, Calendar, FileText } from "lucide-react";

export function Grants() {
  const grants = [
    {
      id: "1",
      title: "Community Development Block Grant",
      amount: "$500,000",
      deadline: "March 15, 2024",
      status: "Application Submitted",
      eligibility: "Qualified"
    },
    {
      id: "2", 
      title: "Housing Trust Fund",
      amount: "$750,000",
      deadline: "April 30, 2024",
      status: "In Progress",
      eligibility: "Under Review"
    },
    {
      id: "3",
      title: "Infrastructure Improvement Grant",
      amount: "$1,200,000",
      deadline: "June 1, 2024", 
      status: "Available",
      eligibility: "Qualified"
    }
  ];

  return (
    <div className="flex-1 overflow-auto">
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-primary">Grants & Funding</h1>
          <Button data-testid="button-find-grants">Find New Grants</Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {grants.map((grant) => (
            <Card key={grant.id} data-testid={`grant-card-${grant.id}`}>
              <CardHeader>
                <CardTitle className="text-lg">{grant.title}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <DollarSign className="h-4 w-4 text-green-600" />
                    <span className="font-semibold">{grant.amount}</span>
                  </div>
                  <Badge variant="secondary">{grant.eligibility}</Badge>
                </div>

                <div className="flex items-center space-x-2">
                  <Calendar className="h-4 w-4 text-blue-600" />
                  <span className="text-sm text-muted-foreground">Due: {grant.deadline}</span>
                </div>

                <div className="flex items-center space-x-2">
                  <FileText className="h-4 w-4 text-purple-600" />
                  <span className="text-sm font-medium">{grant.status}</span>
                </div>

                <Button className="w-full" variant="outline" data-testid={`button-view-grant-${grant.id}`}>
                  View Details
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}