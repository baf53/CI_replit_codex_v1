import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Check, X, Settings } from "lucide-react";

export function Integrations() {
  const integrations = [
    {
      id: "1",
      name: "QuickBooks",
      description: "Financial management and accounting",
      status: "Connected",
      enabled: true,
      category: "Finance"
    },
    {
      id: "2",
      name: "MailChimp",
      description: "Email marketing and newsletters",
      status: "Connected",
      enabled: true,
      category: "Marketing"
    },
    {
      id: "3",
      name: "Salesforce",
      description: "Customer relationship management",
      status: "Available",
      enabled: false,
      category: "CRM"
    },
    {
      id: "4",
      name: "Slack",
      description: "Team communication and collaboration",
      status: "Connected",
      enabled: false,
      category: "Communication"
    },
    {
      id: "5",
      name: "Google Analytics",
      description: "Website and campaign analytics",
      status: "Available",
      enabled: false,
      category: "Analytics"
    }
  ];

  const getStatusIcon = (status: string) => {
    return status === "Connected" ? Check : X;
  };

  const getStatusColor = (status: string) => {
    return status === "Connected" ? "text-green-600" : "text-gray-400";
  };

  return (
    <div className="flex-1 overflow-auto">
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-primary">Integrations</h1>
          <Button data-testid="button-browse-integrations">Browse All</Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {integrations.map((integration) => {
            const StatusIcon = getStatusIcon(integration.status);
            return (
              <Card key={integration.id} data-testid={`integration-card-${integration.id}`}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">{integration.name}</CardTitle>
                    <StatusIcon className={`h-5 w-5 ${getStatusColor(integration.status)}`} />
                  </div>
                  <Badge variant="outline">{integration.category}</Badge>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground">
                    {integration.description}
                  </p>

                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">
                      {integration.status === "Connected" ? "Enabled" : "Available"}
                    </span>
                    <Switch 
                      checked={integration.enabled} 
                      disabled={integration.status !== "Connected"}
                      data-testid={`switch-${integration.id}`}
                    />
                  </div>

                  <div className="flex space-x-2">
                    {integration.status === "Connected" ? (
                      <>
                        <Button size="sm" variant="outline" className="flex-1" data-testid={`button-configure-${integration.id}`}>
                          <Settings className="h-4 w-4 mr-2" />
                          Configure
                        </Button>
                        <Button size="sm" variant="destructive" className="flex-1" data-testid={`button-disconnect-${integration.id}`}>
                          Disconnect
                        </Button>
                      </>
                    ) : (
                      <Button size="sm" className="w-full" data-testid={`button-connect-${integration.id}`}>
                        Connect
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}