import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Star, Phone, Mail } from "lucide-react";

export function ConsultantDirectory() {
  const consultants = [
    {
      id: "1",
      name: "Sarah Mitchell",
      specialty: "Grant Writing",
      rating: 4.9,
      experience: "8 years",
      contact: { phone: "(555) 123-4567", email: "sarah@example.com" }
    },
    {
      id: "2", 
      name: "David Chen",
      specialty: "Project Management",
      rating: 4.8,
      experience: "12 years",
      contact: { phone: "(555) 234-5678", email: "david@example.com" }
    },
    {
      id: "3",
      name: "Maria Rodriguez",
      specialty: "Compliance & Legal",
      rating: 5.0,
      experience: "15 years",
      contact: { phone: "(555) 345-6789", email: "maria@example.com" }
    }
  ];

  return (
    <div className="flex-1 overflow-auto">
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-primary">Consultant Directory</h1>
          <Button data-testid="button-add-consultant">Add Consultant</Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {consultants.map((consultant) => (
            <Card key={consultant.id} data-testid={`consultant-card-${consultant.id}`}>
              <CardHeader className="text-center">
                <Avatar className="h-16 w-16 mx-auto mb-4">
                  <AvatarImage src="" alt={consultant.name} />
                  <AvatarFallback>{consultant.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                </Avatar>
                <CardTitle className="text-xl">{consultant.name}</CardTitle>
                <Badge variant="secondary">{consultant.specialty}</Badge>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-center space-x-2">
                  <Star className="h-4 w-4 text-yellow-500 fill-current" />
                  <span className="font-medium">{consultant.rating}</span>
                  <span className="text-sm text-muted-foreground">({consultant.experience})</span>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center space-x-2 text-sm">
                    <Phone className="h-4 w-4 text-muted-foreground" />
                    <span>{consultant.contact.phone}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm">
                    <Mail className="h-4 w-4 text-muted-foreground" />
                    <span>{consultant.contact.email}</span>
                  </div>
                </div>

                <div className="flex space-x-2">
                  <Button size="sm" className="flex-1" data-testid={`button-contact-${consultant.id}`}>
                    Contact
                  </Button>
                  <Button size="sm" variant="outline" className="flex-1" data-testid={`button-profile-${consultant.id}`}>
                    View Profile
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