import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { User, Bell, Shield, Database } from "lucide-react";

export function Settings() {
  return (
    <div className="flex-1 overflow-auto">
      <div className="p-6 space-y-6">
        <h1 className="text-3xl font-bold text-primary">Settings</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Profile Settings */}
          <Card data-testid="settings-profile">
            <CardHeader>
              <CardTitle className="flex items-center">
                <User className="h-5 w-5 mr-2" />
                Profile Settings
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="orgName">Organization Name</Label>
                <Input id="orgName" defaultValue="Collective Impact Demo" data-testid="input-org-name" />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input id="email" type="email" defaultValue="demo@collectiveimpact.org" data-testid="input-email" />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <Input id="phone" defaultValue="(918) 555-0123" data-testid="input-phone" />
              </div>
              
              <Button data-testid="button-save-profile">Save Changes</Button>
            </CardContent>
          </Card>

          {/* Notification Settings */}
          <Card data-testid="settings-notifications">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Bell className="h-5 w-5 mr-2" />
                Notifications
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Email Notifications</p>
                  <p className="text-sm text-muted-foreground">Receive email updates</p>
                </div>
                <Switch defaultChecked data-testid="switch-email-notifications" />
              </div>
              
              <Separator />
              
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Grant Deadlines</p>
                  <p className="text-sm text-muted-foreground">Alert for upcoming deadlines</p>
                </div>
                <Switch defaultChecked data-testid="switch-grant-deadlines" />
              </div>
              
              <Separator />
              
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Project Updates</p>
                  <p className="text-sm text-muted-foreground">Weekly project summaries</p>
                </div>
                <Switch data-testid="switch-project-updates" />
              </div>
            </CardContent>
          </Card>

          {/* Security Settings */}
          <Card data-testid="settings-security">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Shield className="h-5 w-5 mr-2" />
                Security
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Current Password</Label>
                <Input type="password" placeholder="Enter current password" data-testid="input-current-password" />
              </div>
              
              <div className="space-y-2">
                <Label>New Password</Label>
                <Input type="password" placeholder="Enter new password" data-testid="input-new-password" />
              </div>
              
              <div className="space-y-2">
                <Label>Confirm Password</Label>
                <Input type="password" placeholder="Confirm new password" data-testid="input-confirm-password" />
              </div>
              
              <Button data-testid="button-update-password">Update Password</Button>
            </CardContent>
          </Card>

          {/* Data Settings */}
          <Card data-testid="settings-data">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Database className="h-5 w-5 mr-2" />
                Data Management
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="font-medium mb-2">Export Data</p>
                <p className="text-sm text-muted-foreground mb-4">
                  Download your organization's data
                </p>
                <Button variant="outline" data-testid="button-export-data">
                  Export All Data
                </Button>
              </div>
              
              <Separator />
              
              <div>
                <p className="font-medium mb-2 text-destructive">Danger Zone</p>
                <p className="text-sm text-muted-foreground mb-4">
                  Permanently delete your account and all data
                </p>
                <Button variant="destructive" data-testid="button-delete-account">
                  Delete Account
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}