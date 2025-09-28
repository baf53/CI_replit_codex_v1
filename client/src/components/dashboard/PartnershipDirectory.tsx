import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Building, Users, Handshake } from "lucide-react";

export function PartnershipDirectory() {
  const partners = [
    {
      id: "1",
      name: "Community Housing Trust",
      type: "Non-Profit",
      focus: "Affordable Housing",
      relationship: "Active Partner",
      projects: 3
    },
    {
      id: "2",
      name: "Local Development Corp",
      type: "Private",
      focus: "Economic Development",
      relationship: "Strategic Alliance",
      projects: 2
    },
    {
      id: "3",
      name: "Environmental Justice Coalition",
      type: "Community Org",
      focus: "Environmental Health",
      relationship: "Collaborative Partner",
      projects: 1
    }
  ];

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "Non-Profit": return Building;
      case "Private": return Building;
      case "Community Org": return Users;
      default: return Handshake;
    }
  };

  return (
    <div className="flex-1 overflow-auto">
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-primary">Partnership Directory</h1>
          <Button data-testid="button-add-partner">Add Partner</Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {partners.map((partner) => {
            const IconComponent = getTypeIcon(partner.type);
            return (
              <Card key={partner.id} data-testid={`partner-card-${partner.id}`}>
                <CardHeader>
                  <div className="flex items-center space-x-3">
                    <div className="h-12 w-12 bg-primary/10 rounded-lg flex items-center justify-center">
                      <IconComponent className="h-6 w-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <CardTitle className="text-lg">{partner.name}</CardTitle>
                      <Badge variant="outline" className="mt-1">{partner.type}</Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Focus Area</p>
                    <p className="text-sm">{partner.focus}</p>
                  </div>

                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Relationship</p>
                    <Badge variant="secondary">{partner.relationship}</Badge>
                  </div>

                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Joint Projects</p>
                    <p className="text-lg font-semibold">{partner.projects}</p>
                  </div>

                  <div className="flex space-x-2">
                    <Button size="sm" className="flex-1" data-testid={`button-contact-partner-${partner.id}`}>
                      Contact
                    </Button>
                    <Button size="sm" variant="outline" className="flex-1" data-testid={`button-view-partner-${partner.id}`}>
                      View Details
                    </Button>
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