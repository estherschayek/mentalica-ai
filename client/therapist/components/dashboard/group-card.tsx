"use client";

import { Users, MessageSquare, Clock, AlertTriangle, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Group } from "@/lib/mock-data";

interface GroupCardProps {
  group: Group;
  translations: {
    members: string;
    messages: string;
    lastActivity: string;
    active: string;
    inactive: string;
    warning: string;
    viewDetails: string;
    alerts: string;
  };
  onSelect: (group: Group) => void;
}

export function GroupCard({ group, translations, onSelect }: GroupCardProps) {
  const statusColors = {
    active: "bg-status-stable",
    inactive: "bg-muted-foreground",
    warning: "bg-status-attention",
  };

  const statusLabels = {
    active: translations.active,
    inactive: translations.inactive,
    warning: translations.warning,
  };

  const unreadAlerts = group.alerts.filter((a) => !a.isRead).length;

  return (
    <div className="bg-card border border-border rounded-lg p-4 hover:border-primary/50 transition-colors">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
            <Users className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground">{group.name}</h3>
            <p className="text-sm text-muted-foreground line-clamp-1">
              {group.description}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span
            className={`w-2 h-2 rounded-full ${statusColors[group.status]}`}
          />
          <span className="text-xs text-muted-foreground">
            {statusLabels[group.status]}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-4">
        <div className="text-center">
          <div className="flex items-center justify-center gap-1 text-muted-foreground mb-1">
            <Users className="h-3.5 w-3.5" />
          </div>
          <p className="text-lg font-semibold text-foreground">
            {group.activeMembers}/{group.memberCount}
          </p>
          <p className="text-xs text-muted-foreground">{translations.members}</p>
        </div>
        <div className="text-center">
          <div className="flex items-center justify-center gap-1 text-muted-foreground mb-1">
            <MessageSquare className="h-3.5 w-3.5" />
          </div>
          <p className="text-lg font-semibold text-foreground">
            {group.messageCount}
          </p>
          <p className="text-xs text-muted-foreground">{translations.messages}</p>
        </div>
        <div className="text-center">
          <div className="flex items-center justify-center gap-1 text-muted-foreground mb-1">
            <Clock className="h-3.5 w-3.5" />
          </div>
          <p className="text-sm font-semibold text-foreground">
            {group.lastActivity}
          </p>
          <p className="text-xs text-muted-foreground">{translations.lastActivity}</p>
        </div>
      </div>

      <div className="flex items-center justify-between">
        {unreadAlerts > 0 ? (
          <div className="flex items-center gap-1 text-status-attention">
            <AlertTriangle className="h-4 w-4" />
            <span className="text-sm">
              {unreadAlerts} {translations.alerts}
            </span>
          </div>
        ) : (
          <div />
        )}
        <Button
          variant="ghost"
          size="sm"
          onClick={() => onSelect(group)}
          className="text-primary"
        >
          {translations.viewDetails}
          <ChevronRight className="h-4 w-4 ml-1" />
        </Button>
      </div>
    </div>
  );
}
