import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, Users, Eye, Share2 } from "lucide-react";

export function Marketing() {
  const campaigns = [
    {
      id: "1",
      name: "Downtown Revitalization Awareness",
      status: "Active",
      reach: "2,840",
      engagement: "8.4%",
      type: "Social Media"
    },
    {
      id: "2",
      name: "Community Meeting Outreach",
      status: "Scheduled",
      reach: "1,200",
      engagement: "12.1%",
      type: "Email"
    },
    {
      id: "3",
      name: "Housing Program Launch",
      status: "Draft",
      reach: "0",
      engagement: "0%",
      type: "Multi-Channel"
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Active": return "default";
      case "Scheduled": return "secondary";
      case "Draft": return "outline";
      default: return "secondary";
    }
  };

  return (
    <div className="flex-1 overflow-auto">
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-primary">Marketing & Outreach</h1>
          <Button data-testid="button-create-campaign">Create Campaign</Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card data-testid="metric-total-reach">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Total Reach</p>
                  <p className="text-2xl font-bold text-foreground">4,040</p>
                </div>
                <Eye className="h-8 w-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>

          <Card data-testid="metric-engagement">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Avg Engagement</p>
                  <p className="text-2xl font-bold text-foreground">10.2%</p>
                </div>
                <TrendingUp className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>

          <Card data-testid="metric-followers">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Followers</p>
                  <p className="text-2xl font-bold text-foreground">1,847</p>
                </div>
                <Users className="h-8 w-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>

          <Card data-testid="metric-shares">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Shares</p>
                  <p className="text-2xl font-bold text-foreground">234</p>
                </div>
                <Share2 className="h-8 w-8 text-orange-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Active Campaigns</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {campaigns.map((campaign) => (
                <div key={campaign.id} className="flex items-center justify-between p-4 border border-border rounded-lg" data-testid={`campaign-${campaign.id}`}>
                  <div className="flex-1">
                    <h4 className="font-medium">{campaign.name}</h4>
                    <p className="text-sm text-muted-foreground">{campaign.type}</p>
                  </div>
                  
                  <div className="flex items-center space-x-6">
                    <div className="text-center">
                      <p className="text-sm font-medium">{campaign.reach}</p>
                      <p className="text-xs text-muted-foreground">Reach</p>
                    </div>
                    
                    <div className="text-center">
                      <p className="text-sm font-medium">{campaign.engagement}</p>
                      <p className="text-xs text-muted-foreground">Engagement</p>
                    </div>
                    
                    <Badge variant={getStatusColor(campaign.status)}>
                      {campaign.status}
                    </Badge>
                    
                    <Button size="sm" variant="outline" data-testid={`button-view-campaign-${campaign.id}`}>
                      View
                    </Button>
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