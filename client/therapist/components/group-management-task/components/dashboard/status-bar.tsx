"use client";

import { Users, MessageSquare, Clock, Bell } from "lucide-react";

interface StatusBarProps {
  translations: {
    totalGroups: string;
    activeMembers: string;
    totalMessages: string;
    avgResponseTime: string;
  };
  stats: {
    totalGroups: number;
    activeMembers: number;
    totalMessages: number;
    averageResponseTime: string;
  };
}

export function StatusBar({ translations, stats }: StatusBarProps) {
  const items = [
    {
      label: translations.totalGroups,
      value: stats.totalGroups.toString(),
      icon: Users,
      color: "text-status-info",
      bgColor: "bg-status-info/10",
    },
    {
      label: translations.activeMembers,
      value: stats.activeMembers.toString(),
      icon: Users,
      color: "text-status-stable",
      bgColor: "bg-status-stable/10",
    },
    {
      label: translations.totalMessages,
      value: stats.totalMessages.toLocaleString(),
      icon: MessageSquare,
      color: "text-primary",
      bgColor: "bg-primary/10",
    },
    {
      label: translations.avgResponseTime,
      value: stats.averageResponseTime,
      icon: Clock,
      color: "text-status-attention",
      bgColor: "bg-status-attention/10",
    },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {items.map((item, index) => {
        const Icon = item.icon;
        return (
          <div
            key={index}
            className="bg-card border border-border rounded-lg p-4 flex items-center gap-3"
          >
            <div className={`p-2 rounded-lg ${item.bgColor}`}>
              <Icon className={`h-5 w-5 ${item.color}`} />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{item.value}</p>
              <p className="text-xs text-muted-foreground">{item.label}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
