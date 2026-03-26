"use client";

import { LayoutDashboard, Bell, StickyNote, Settings } from "lucide-react";

interface MobileNavProps {
  activeTab: "overview" | "alerts" | "notes" | "settings";
  onTabChange: (tab: "overview" | "alerts" | "notes" | "settings") => void;
  translations: {
    overview: string;
    alerts: string;
    notes: string;
    settings: string;
  };
  alertCount?: number;
}

export function MobileNav({
  activeTab,
  onTabChange,
  translations,
  alertCount = 0,
}: MobileNavProps) {
  const tabs = [
    { id: "overview" as const, icon: LayoutDashboard, label: translations.overview },
    { id: "alerts" as const, icon: Bell, label: translations.alerts, badge: alertCount },
    { id: "notes" as const, icon: StickyNote, label: translations.notes },
    { id: "settings" as const, icon: Settings, label: translations.settings },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-card border-t border-border md:hidden z-50">
      <div className="flex items-center justify-around py-2">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`flex flex-col items-center gap-1 px-4 py-2 relative ${
                isActive ? "text-primary" : "text-muted-foreground"
              }`}
            >
              <div className="relative">
                <Icon className="h-5 w-5" />
                {tab.badge && tab.badge > 0 && (
                  <span className="absolute -top-1 -right-1 bg-destructive text-destructive-foreground text-xs rounded-full h-4 w-4 flex items-center justify-center">
                    {tab.badge}
                  </span>
                )}
              </div>
              <span className="text-xs">{tab.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
