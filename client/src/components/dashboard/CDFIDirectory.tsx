import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { DollarSign, MapPin, Star } from "lucide-react";

export function CDFIDirectory() {
  const cdfis = [
    {
      id: "1",
      name: "Oklahoma Community Capital",
      location: "Oklahoma City, OK",
      focus: "Small Business & Housing",
      rating: 4.8,
      loanRange: "$10K - $2M",
      specialties: ["Microfinance", "Real Estate"]
    },
    {
      id: "2",
      name: "Native American CDFI Network",
      location: "Tulsa, OK", 
      focus: "Native Communities",
      rating: 4.9,
      loanRange: "$5K - $500K",
      specialties: ["Community Development", "Cultural Preservation"]
    },
    {
      id: "3",
      name: "Rural Development Partners",
      location: "Statewide",
      focus: "Rural Communities",
      rating: 4.6,
      loanRange: "$25K - $1M",
      specialties: ["Agricultural", "Infrastructure"]
    }
  ];

  return (
    <div className="flex-1 overflow-auto">
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-primary">CDFI Directory</h1>
          <Button data-testid="button-find-cdfi">Find CDFI</Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cdfis.map((cdfi) => (
            <Card key={cdfi.id} data-testid={`cdfi-card-${cdfi.id}`}>
              <CardHeader>
                <CardTitle className="text-lg">{cdfi.name}</CardTitle>
                <div className="flex items-center space-x-2">
                  <MapPin className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">{cdfi.location}</span>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Focus Area</p>
                  <p className="text-sm">{cdfi.focus}</p>
                </div>

                <div className="flex items-center space-x-2">
                  <Star className="h-4 w-4 text-yellow-500 fill-current" />
                  <span className="text-sm font-medium">{cdfi.rating} Rating</span>
                </div>

                <div>
                  <p className="text-sm font-medium text-muted-foreground">Loan Range</p>
                  <div className="flex items-center space-x-2">
                    <DollarSign className="h-4 w-4 text-green-600" />
                    <span className="text-sm font-semibold">{cdfi.loanRange}</span>
                  </div>
                </div>

                <div>
                  <p className="text-sm font-medium text-muted-foreground mb-2">Specialties</p>
                  <div className="flex flex-wrap gap-1">
                    {cdfi.specialties.map((specialty, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {specialty}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="flex space-x-2">
                  <Button size="sm" className="flex-1" data-testid={`button-contact-cdfi-${cdfi.id}`}>
                    Contact
                  </Button>
                  <Button size="sm" variant="outline" className="flex-1" data-testid={`button-learn-more-${cdfi.id}`}>
                    Learn More
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}