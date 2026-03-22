"use client";

import { useState, useMemo } from "react";
import { LayoutDashboard } from "lucide-react";
import { StatusBar } from "./status-bar";
import { FilterPanel } from "./filter-panel";
import { GroupCard } from "./group-card";
import { QuickStatusStrip } from "./quick-status-strip";
import { GroupDeepView } from "./group-deep-view";
import { mockGroups, dashboardStats, type Group, type GroupAlert } from "@/lib/mock-data";

interface SupervisorDashboardTranslations {
  groupDashboard: string;
  dashboardSubtitle: string;
  totalGroups: string;
  activeMembers: string;
  totalMessages: string;
  avgResponseTime: string;
  searchGroups: string;
  allStatuses: string;
  active: string;
  inactive: string;
  warning: string;
  sortBy: string;
  name: string;
  activity: string;
  members: string;
  filters: string;
  messages: string;
  lastActivity: string;
  viewDetails: string;
  alerts: string;
  recentAlerts: string;
  noAlerts: string;
  noGroups: string;
  back: string;
  close: string;
  overview: string;
  notes: string;
  settings: string;
  online: string;
  offline: string;
  away: string;
  busy: string;
  admin: string;
  moderator: string;
  member: string;
  markAsRead: string;
  markAllRead: string;
  dismiss: string;
  addNote: string;
  noNotes: string;
  pinned: string;
  save: string;
  cancel: string;
  edit: string;
  delete: string;
  newNotePlaceholder: string;
  notificationsLabel: string;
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
}

interface SupervisorDashboardProps {
  translations: SupervisorDashboardTranslations;
}

export function SupervisorDashboard({ translations }: SupervisorDashboardProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [sortBy, setSortBy] = useState("activity");
  const [selectedGroup, setSelectedGroup] = useState<Group | null>(null);

  // Get all alerts from all groups
  const allAlerts: GroupAlert[] = mockGroups.flatMap((g) => g.alerts);

  // Filter and sort groups
  const filteredGroups = useMemo(() => {
    let result = [...mockGroups];

    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (g) =>
          g.name.toLowerCase().includes(query) ||
          g.description.toLowerCase().includes(query)
      );
    }

    // Status filter
    if (statusFilter !== "all") {
      result = result.filter((g) => g.status === statusFilter);
    }

    // Sort
    switch (sortBy) {
      case "name":
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case "members":
        result.sort((a, b) => b.memberCount - a.memberCount);
        break;
      case "activity":
      default:
        result.sort((a, b) => b.activeMembers - a.activeMembers);
        break;
    }

    return result;
  }, [searchQuery, statusFilter, sortBy]);

  if (selectedGroup) {
    return (
      <div className="w-full max-w-6xl mx-auto">
        <GroupDeepView
          group={selectedGroup}
          translations={{
            back: translations.back,
            close: translations.close,
            overview: translations.overview,
            alerts: translations.alerts,
            notes: translations.notes,
            settings: translations.settings,
            members: translations.members,
            messages: translations.messages,
            lastActivity: translations.lastActivity,
            active: translations.active,
            inactive: translations.inactive,
            warning: translations.warning,
            online: translations.online,
            offline: translations.offline,
            away: translations.away,
            busy: translations.busy,
            admin: translations.admin,
            moderator: translations.moderator,
            member: translations.member,
            markAsRead: translations.markAsRead,
            markAllRead: translations.markAllRead,
            noAlerts: translations.noAlerts,
            dismiss: translations.dismiss,
            addNote: translations.addNote,
            noNotes: translations.noNotes,
            pinned: translations.pinned,
            save: translations.save,
            cancel: translations.cancel,
            edit: translations.edit,
            delete: translations.delete,
            newNotePlaceholder: translations.newNotePlaceholder,
            notificationsLabel: translations.notificationsLabel,
            notificationsDesc: translations.notificationsDesc,
            emailAlerts: translations.emailAlerts,
            emailAlertsDesc: translations.emailAlertsDesc,
            visibility: translations.visibility,
            visibilityDesc: translations.visibilityDesc,
            public: translations.public,
            private: translations.private,
            membersOnly: translations.membersOnly,
            dangerZone: translations.dangerZone,
            deleteGroup: translations.deleteGroup,
            deleteGroupDesc: translations.deleteGroupDesc,
          }}
          onBack={() => setSelectedGroup(null)}
        />
      </div>
    );
  }

  return (
    <div className="w-full max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="p-2 rounded-lg bg-primary/10">
          <LayoutDashboard className="h-6 w-6 text-primary" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-foreground">
            {translations.groupDashboard}
          </h1>
          <p className="text-sm text-muted-foreground">
            {translations.dashboardSubtitle}
          </p>
        </div>
      </div>

      {/* Quick Status Strip */}
      <QuickStatusStrip
        alerts={allAlerts}
        translations={{
          recentAlerts: translations.recentAlerts,
          noAlerts: translations.noAlerts,
        }}
      />

      {/* Stats Bar */}
      <StatusBar
        translations={{
          totalGroups: translations.totalGroups,
          activeMembers: translations.activeMembers,
          totalMessages: translations.totalMessages,
          avgResponseTime: translations.avgResponseTime,
        }}
        stats={dashboardStats}
      />

      {/* Filter Panel */}
      <FilterPanel
        translations={{
          searchGroups: translations.searchGroups,
          allStatuses: translations.allStatuses,
          active: translations.active,
          inactive: translations.inactive,
          warning: translations.warning,
          sortBy: translations.sortBy,
          name: translations.name,
          activity: translations.activity,
          members: translations.members,
          filters: translations.filters,
        }}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        statusFilter={statusFilter}
        onStatusChange={setStatusFilter}
        sortBy={sortBy}
        onSortChange={setSortBy}
      />

      {/* Groups Grid */}
      {filteredGroups.length === 0 ? (
        <div className="text-center py-12 text-muted-foreground">
          <LayoutDashboard className="h-12 w-12 mx-auto mb-3 opacity-50" />
          <p>{translations.noGroups}</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-4">
          {filteredGroups.map((group) => (
            <GroupCard
              key={group.id}
              group={group}
              translations={{
                members: translations.members,
                messages: translations.messages,
                lastActivity: translations.lastActivity,
                active: translations.active,
                inactive: translations.inactive,
                warning: translations.warning,
                viewDetails: translations.viewDetails,
                alerts: translations.alerts,
              }}
              onSelect={setSelectedGroup}
            />
          ))}
        </div>
      )}
    </div>
  );
}
