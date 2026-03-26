"use client";

import { Settings, Bell, Eye, Shield, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface SettingsScreenProps {
  translations: {
    settings: string;
    notifications: string;
    notificationsDesc: string;
    emailAlerts: string;
    emailAlertsDesc: string;
    visibility: string;
    visibilityDesc: string;
    public: string;
    private: string;
    membersOnly: string;
    dangerZone: string;
    deleteGroup: string;
    deleteGroupDesc: string;
    save: string;
  };
  settings: {
    notifications: boolean;
    emailAlerts: boolean;
    visibility: string;
  };
  onSettingsChange: (key: string, value: boolean | string) => void;
  onDeleteGroup: () => void;
}

export function SettingsScreen({
  translations,
  settings,
  onSettingsChange,
  onDeleteGroup,
}: SettingsScreenProps) {
  return (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
        <Settings className="h-5 w-5" />
        {translations.settings}
      </h3>

      <div className="space-y-6">
        {/* Notifications */}
        <div className="flex items-center justify-between">
          <div className="flex items-start gap-3">
            <Bell className="h-5 w-5 text-muted-foreground mt-0.5" />
            <div>
              <Label className="text-foreground">{translations.notifications}</Label>
              <p className="text-sm text-muted-foreground">
                {translations.notificationsDesc}
              </p>
            </div>
          </div>
          <Switch
            checked={settings.notifications}
            onCheckedChange={(checked) => onSettingsChange("notifications", checked)}
          />
        </div>

        {/* Email Alerts */}
        <div className="flex items-center justify-between">
          <div className="flex items-start gap-3">
            <Bell className="h-5 w-5 text-muted-foreground mt-0.5" />
            <div>
              <Label className="text-foreground">{translations.emailAlerts}</Label>
              <p className="text-sm text-muted-foreground">
                {translations.emailAlertsDesc}
              </p>
            </div>
          </div>
          <Switch
            checked={settings.emailAlerts}
            onCheckedChange={(checked) => onSettingsChange("emailAlerts", checked)}
          />
        </div>

        {/* Visibility */}
        <div className="flex items-center justify-between">
          <div className="flex items-start gap-3">
            <Eye className="h-5 w-5 text-muted-foreground mt-0.5" />
            <div>
              <Label className="text-foreground">{translations.visibility}</Label>
              <p className="text-sm text-muted-foreground">
                {translations.visibilityDesc}
              </p>
            </div>
          </div>
          <Select
            value={settings.visibility}
            onValueChange={(value) => onSettingsChange("visibility", value)}
          >
            <SelectTrigger className="w-[150px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="public">{translations.public}</SelectItem>
              <SelectItem value="private">{translations.private}</SelectItem>
              <SelectItem value="members">{translations.membersOnly}</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Danger Zone */}
        <div className="border-t border-border pt-6">
          <div className="flex items-start gap-3">
            <Shield className="h-5 w-5 text-destructive mt-0.5" />
            <div className="flex-1">
              <Label className="text-destructive">{translations.dangerZone}</Label>
              <p className="text-sm text-muted-foreground mb-3">
                {translations.deleteGroupDesc}
              </p>
              <Button variant="destructive" size="sm" onClick={onDeleteGroup}>
                <Trash2 className="h-4 w-4 mr-2" />
                {translations.deleteGroup}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
