"use client";

import { Bell, AlertTriangle, CheckCircle, Info } from "lucide-react";
import type { GroupAlert } from "@/lib/mock-data";

interface QuickStatusStripProps {
  alerts: GroupAlert[];
  translations: {
    recentAlerts: string;
    noAlerts: string;
  };
}

export function QuickStatusStrip({ alerts, translations }: QuickStatusStripProps) {
  const unreadAlerts = alerts.filter((a) => !a.isRead).slice(0, 3);

  const alertIcons = {
    warning: AlertTriangle,
    error: AlertTriangle,
    success: CheckCircle,
    info: Info,
  };

  const alertColors = {
    warning: "text-yellow-500 bg-yellow-500/10",
    error: "text-red-500 bg-red-500/10",
    success: "text-green-500 bg-green-500/10",
    info: "text-blue-500 bg-blue-500/10",
  };

  if (unreadAlerts.length === 0) {
    return (
      <div className="bg-card border border-border rounded-lg p-3 flex items-center gap-2 text-muted-foreground">
        <Bell className="h-4 w-4" />
        <span className="text-sm">{translations.noAlerts}</span>
      </div>
    );
  }

  return (
    <div className="bg-card border border-border rounded-lg p-3">
      <div className="flex items-center gap-2 mb-2">
        <Bell className="h-4 w-4 text-primary" />
        <span className="text-sm font-medium text-foreground">
          {translations.recentAlerts}
        </span>
      </div>
      <div className="flex flex-wrap gap-2">
        {unreadAlerts.map((alert) => {
          const Icon = alertIcons[alert.type];
          const colorClass = alertColors[alert.type];
          return (
            <div
              key={alert.id}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-sm ${colorClass}`}
            >
              <Icon className="h-3.5 w-3.5" />
              <span>{alert.title}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
