import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { TrendingUp, DollarSign, PieChart, Target } from "lucide-react";

export function Funding() {
  return (
    <div className="flex-1 overflow-auto">
      <div className="p-6 space-y-6">
        <h1 className="text-3xl font-bold text-primary">Funding Overview</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card data-testid="funding-total">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Total Secured</p>
                  <p className="text-2xl font-bold text-foreground">$2.4M</p>
                </div>
                <DollarSign className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>

          <Card data-testid="funding-pending">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Pending</p>
                  <p className="text-2xl font-bold text-foreground">$1.8M</p>
                </div>
                <PieChart className="h-8 w-8 text-orange-600" />
              </div>
            </CardContent>
          </Card>

          <Card data-testid="funding-target">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Target Goal</p>
                  <p className="text-2xl font-bold text-foreground">$5.0M</p>
                </div>
                <Target className="h-8 w-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>

          <Card data-testid="funding-progress">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Progress</p>
                  <p className="text-2xl font-bold text-foreground">48%</p>
                </div>
                <TrendingUp className="h-8 w-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Funding Sources</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { source: "Federal Grants", amount: "$1,200,000", percentage: 50 },
                { source: "State Funding", amount: "$720,000", percentage: 30 },
                { source: "Private Donations", amount: "$360,000", percentage: 15 },
                { source: "Local Government", amount: "$120,000", percentage: 5 }
              ].map((item, index) => (
                <div key={index} className="flex items-center justify-between p-3 border border-border rounded-lg" data-testid={`funding-source-${index}`}>
                  <div className="flex-1">
                    <h4 className="font-medium">{item.source}</h4>
                    <p className="text-sm text-muted-foreground">{item.amount}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">{item.percentage}%</p>
                    <div className="w-20 bg-muted rounded-full h-2">
                      <div 
                        className="bg-primary h-2 rounded-full" 
                        style={{ width: `${item.percentage}%` }}
                      ></div>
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