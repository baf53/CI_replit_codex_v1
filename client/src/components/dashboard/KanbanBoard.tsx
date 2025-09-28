import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export function KanbanBoard() {
  const columns = [
    {
      title: "Planning",
      items: [
        { id: "1", title: "Site Assessment", project: "Downtown Revitalization", priority: "High" },
        { id: "2", title: "Community Outreach", project: "Youth Housing", priority: "Medium" }
      ]
    },
    {
      title: "In Progress", 
      items: [
        { id: "3", title: "Permit Applications", project: "Green Infrastructure", priority: "High" },
        { id: "4", title: "Budget Review", project: "Community Center", priority: "Low" }
      ]
    },
    {
      title: "Review",
      items: [
        { id: "5", title: "Environmental Impact", project: "Downtown Revitalization", priority: "Medium" }
      ]
    },
    {
      title: "Complete",
      items: [
        { id: "6", title: "Initial Survey", project: "Youth Housing", priority: "High" },
        { id: "7", title: "Stakeholder Meeting", project: "Green Infrastructure", priority: "Low" }
      ]
    }
  ];

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "High": return "destructive";
      case "Medium": return "default";
      case "Low": return "secondary";
      default: return "secondary";
    }
  };

  return (
    <div className="flex-1 overflow-auto">
      <div className="p-6 space-y-6">
        <h1 className="text-3xl font-bold text-primary">Kanban Board</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {columns.map((column, columnIndex) => (
            <Card key={columnIndex} className="h-fit">
              <CardHeader className="pb-4">
                <CardTitle className="text-lg">{column.title}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {column.items.map((item) => (
                  <div 
                    key={item.id} 
                    className="p-3 bg-muted rounded-lg border border-border"
                    data-testid={`kanban-item-${item.id}`}
                  >
                    <h4 className="font-medium text-sm mb-2">{item.title}</h4>
                    <p className="text-xs text-muted-foreground mb-2">{item.project}</p>
                    <Badge variant={getPriorityColor(item.priority)} className="text-xs">
                      {item.priority}
                    </Badge>
                  </div>
                ))}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}