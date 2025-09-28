import { Button } from "@/components/ui/button";
import { 
  Home, 
  Map, 
  FolderOpen, 
  BarChart3, 
  Calendar,
  DollarSign,
  Users,
  BookOpen,
  Settings,
  LogOut
} from "lucide-react";

interface SidebarProps {
  activeView: string;
  onViewChange: (view: string) => void;
  onSignOut: () => void;
  hasCompletedOnboarding: boolean;
}

export function Sidebar({ activeView, onViewChange, onSignOut, hasCompletedOnboarding }: SidebarProps) {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'map', label: 'Map View', icon: Map },
    { id: 'projects', label: 'Projects', icon: FolderOpen },
    { id: 'grants', label: 'Grants', icon: DollarSign },
    { id: 'funding', label: 'Funding', icon: BarChart3 },
    { id: 'partners', label: 'Partners', icon: Users },
    { id: 'learning', label: 'Learning', icon: BookOpen },
    { id: 'reporting', label: 'Reporting', icon: BarChart3 },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <div className="w-64 bg-white border-r border-border flex flex-col">
      <div className="p-6 border-b border-border">
        <h2 className="font-semibold text-lg text-primary">
          Collective Impact
        </h2>
      </div>
      
      <nav className="flex-1 p-4 space-y-2">
        {menuItems.map((item) => (
          <Button
            key={item.id}
            variant={activeView === item.id ? "default" : "ghost"}
            className="w-full justify-start"
            onClick={() => onViewChange(item.id)}
            data-testid={`nav-${item.id}`}
          >
            <item.icon className="h-4 w-4 mr-3" />
            {item.label}
          </Button>
        ))}
      </nav>
      
      <div className="p-4 border-t border-border">
        <Button
          variant="ghost"
          className="w-full justify-start text-muted-foreground hover:text-foreground"
          onClick={onSignOut}
          data-testid="button-sign-out"
        >
          <LogOut className="h-4 w-4 mr-3" />
          Sign Out
        </Button>
      </div>
    </div>
  );
}