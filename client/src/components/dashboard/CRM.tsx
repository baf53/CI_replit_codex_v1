import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Phone, Mail, Building, Calendar } from "lucide-react";

export function CRM() {
  const contacts = [
    {
      id: "1",
      name: "Jennifer Martinez",
      organization: "Tulsa Housing Authority",
      role: "Program Director",
      email: "j.martinez@tulsa.gov",
      phone: "(918) 555-0123",
      lastContact: "2 days ago",
      status: "Active"
    },
    {
      id: "2",
      name: "Robert Johnson",
      organization: "First National Bank",
      role: "Community Development Manager",
      email: "robert.j@fnb.com",
      phone: "(918) 555-0456",
      lastContact: "1 week ago",
      status: "Prospect"
    },
    {
      id: "3",
      name: "Sarah Williams",
      organization: "Community Foundation",
      role: "Grants Manager",
      email: "swilliams@foundation.org", 
      phone: "(918) 555-0789",
      lastContact: "3 days ago",
      status: "Partner"
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Active": return "default";
      case "Prospect": return "secondary";
      case "Partner": return "outline";
      default: return "secondary";
    }
  };

  return (
    <div className="flex-1 overflow-auto">
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-primary">Contact Management</h1>
          <Button data-testid="button-add-contact">Add Contact</Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {contacts.map((contact) => (
            <Card key={contact.id} data-testid={`contact-card-${contact.id}`}>
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <Avatar>
                    <AvatarImage src="" alt={contact.name} />
                    <AvatarFallback>{contact.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <CardTitle className="text-lg">{contact.name}</CardTitle>
                    <p className="text-sm text-muted-foreground">{contact.role}</p>
                  </div>
                  <Badge variant={getStatusColor(contact.status)}>
                    {contact.status}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center space-x-2 text-sm">
                  <Building className="h-4 w-4 text-muted-foreground" />
                  <span>{contact.organization}</span>
                </div>

                <div className="space-y-2 text-sm">
                  <div className="flex items-center space-x-2">
                    <Mail className="h-4 w-4 text-muted-foreground" />
                    <span>{contact.email}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Phone className="h-4 w-4 text-muted-foreground" />
                    <span>{contact.phone}</span>
                  </div>
                </div>

                <div className="flex items-center space-x-2 text-sm">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <span>Last contact: {contact.lastContact}</span>
                </div>

                <div className="flex space-x-2">
                  <Button size="sm" className="flex-1" data-testid={`button-contact-${contact.id}`}>
                    Contact
                  </Button>
                  <Button size="sm" variant="outline" className="flex-1" data-testid={`button-edit-${contact.id}`}>
                    Edit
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