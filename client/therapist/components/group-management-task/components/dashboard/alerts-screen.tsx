"use client";

import { AlertTriangle, CheckCircle, Info, X, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { GroupAlert } from "@/lib/mock-data";

interface AlertsScreenProps {
  alerts: GroupAlert[];
  translations: {
    alerts: string;
    markAsRead: string;
    markAllRead: string;
    noAlerts: string;
    dismiss: string;
  };
  onMarkAsRead: (alertId: string) => void;
  onMarkAllRead: () => void;
  onDismiss: (alertId: string) => void;
}

export function AlertsScreen({
  alerts,
  translations,
  onMarkAsRead,
  onMarkAllRead,
  onDismiss,
}: AlertsScreenProps) {
  const alertIcons = {
    warning: AlertTriangle,
    error: AlertTriangle,
    success: CheckCircle,
    info: Info,
  };

  const alertColors = {
    warning: "border-status-attention/50 bg-status-attention/5",
    error: "border-status-critical/50 bg-status-critical/5",
    success: "border-status-stable/50 bg-status-stable/5",
    info: "border-status-info/50 bg-status-info/5",
  };

  const iconColors = {
    warning: "text-status-attention",
    error: "text-status-critical",
    success: "text-status-stable",
    info: "text-status-info",
  };

  const unreadAlerts = alerts.filter((a) => !a.isRead);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-foreground">
          {translations.alerts} ({unreadAlerts.length})
        </h3>
        {unreadAlerts.length > 0 && (
          <Button variant="outline" size="sm" onClick={onMarkAllRead}>
            <Check className="h-4 w-4 mr-2" />
            {translations.markAllRead}
          </Button>
        )}
      </div>

      {alerts.length === 0 ? (
        <div className="text-center py-8 text-muted-foreground">
          <Info className="h-12 w-12 mx-auto mb-3 opacity-50" />
          <p>{translations.noAlerts}</p>
        </div>
      ) : (
        <div className="space-y-3">
          {alerts.map((alert) => {
            const Icon = alertIcons[alert.type];
            return (
              <div
                key={alert.id}
                className={`border rounded-lg p-4 ${alertColors[alert.type]} ${
                  alert.isRead ? "opacity-60" : ""
                }`}
              >
                <div className="flex items-start gap-3">
                  <Icon className={`h-5 w-5 mt-0.5 ${iconColors[alert.type]}`} />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="font-medium text-foreground">{alert.title}</h4>
                      <span className="text-xs text-muted-foreground whitespace-nowrap">
                        {alert.timestamp}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground mt-1">
                      {alert.message}
                    </p>
                  </div>
                  <div className="flex items-center gap-1">
                    {!alert.isRead && (
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8"
                        onClick={() => onMarkAsRead(alert.id)}
                      >
                        <Check className="h-4 w-4" />
                      </Button>
                    )}
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8"
                      onClick={() => onDismiss(alert.id)}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
