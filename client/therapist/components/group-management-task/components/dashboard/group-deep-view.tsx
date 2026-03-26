"use client";

import { useState } from "react";
import { ArrowLeft, Users, Bell, StickyNote, Settings, LayoutDashboard, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AlertsScreen } from "./alerts-screen";
import { NotesScreen } from "./notes-screen";
import { SettingsScreen } from "./settings-screen";
import type { Group, GroupMember, GroupAlert, GroupNote } from "@/lib/mock-data";

interface GroupDeepViewProps {
  group: Group;
  translations: {
    back: string;
    close: string;
    overview: string;
    alerts: string;
    notes: string;
    settings: string;
    members: string;
    messages: string;
    lastActivity: string;
    active: string;
    inactive: string;
    warning: string;
    online: string;
    offline: string;
    away: string;
    busy: string;
    admin: string;
    moderator: string;
    member: string;
    markAsRead: string;
    markAllRead: string;
    noAlerts: string;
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
  };
  onBack: () => void;
}

export function GroupDeepView({ group, translations, onBack }: GroupDeepViewProps) {
  const [alerts, setAlerts] = useState<GroupAlert[]>(group.alerts);
  const [notes, setNotes] = useState<GroupNote[]>(group.notes);
  const [groupSettings, setGroupSettings] = useState({
    notifications: true,
    emailAlerts: false,
    visibility: "members",
  });

  const statusColors = {
    online: "bg-green-500",
    offline: "bg-gray-400",
    away: "bg-yellow-500",
    busy: "bg-red-500",
  };

  const statusLabels = {
    online: translations.online,
    offline: translations.offline,
    away: translations.away,
    busy: translations.busy,
  };

  const roleLabels = {
    admin: translations.admin,
    moderator: translations.moderator,
    member: translations.member,
  };

  const handleMarkAsRead = (alertId: string) => {
    setAlerts(alerts.map((a) => (a.id === alertId ? { ...a, isRead: true } : a)));
  };

  const handleMarkAllRead = () => {
    setAlerts(alerts.map((a) => ({ ...a, isRead: true })));
  };

  const handleDismissAlert = (alertId: string) => {
    setAlerts(alerts.filter((a) => a.id !== alertId));
  };

  const handleAddNote = (content: string) => {
    const newNote: GroupNote = {
      id: `n${Date.now()}`,
      content,
      author: "Current User",
      timestamp: new Date().toISOString().split("T")[0],
      groupId: group.id,
      isPinned: false,
    };
    setNotes([newNote, ...notes]);
  };

  const handleDeleteNote = (noteId: string) => {
    setNotes(notes.filter((n) => n.id !== noteId));
  };

  const handleTogglePin = (noteId: string) => {
    setNotes(notes.map((n) => (n.id === noteId ? { ...n, isPinned: !n.isPinned } : n)));
  };

  const handleEditNote = (noteId: string, content: string) => {
    setNotes(notes.map((n) => (n.id === noteId ? { ...n, content } : n)));
  };

  const handleSettingsChange = (key: string, value: boolean | string) => {
    setGroupSettings({ ...groupSettings, [key]: value });
  };

  const unreadAlerts = alerts.filter((a) => !a.isRead).length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={onBack} className="text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div className="flex-1">
          <h2 className="text-xl font-bold text-foreground">{group.name}</h2>
          <p className="text-sm text-muted-foreground">{group.description}</p>
        </div>
        <Button 
          variant="outline" 
          size="sm" 
          onClick={onBack}
          className="text-destructive border-destructive hover:bg-destructive/10"
        >
          <X className="h-4 w-4 mr-1.5" />
          {translations.close}
        </Button>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="w-full justify-start">
          <TabsTrigger value="overview" className="flex items-center gap-2">
            <LayoutDashboard className="h-4 w-4" />
            <span className="hidden sm:inline">{translations.overview}</span>
          </TabsTrigger>
          <TabsTrigger value="alerts" className="flex items-center gap-2">
            <Bell className="h-4 w-4" />
            <span className="hidden sm:inline">{translations.alerts}</span>
            {unreadAlerts > 0 && (
              <span className="bg-destructive text-destructive-foreground text-xs rounded-full px-1.5">
                {unreadAlerts}
              </span>
            )}
          </TabsTrigger>
          <TabsTrigger value="notes" className="flex items-center gap-2">
            <StickyNote className="h-4 w-4" />
            <span className="hidden sm:inline">{translations.notes}</span>
          </TabsTrigger>
          <TabsTrigger value="settings" className="flex items-center gap-2">
            <Settings className="h-4 w-4" />
            <span className="hidden sm:inline">{translations.settings}</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="mt-6">
          {/* Members List */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
              <Users className="h-5 w-5" />
              {translations.members} ({group.members.length})
            </h3>
            <div className="grid gap-3">
              {group.members.map((member) => (
                <div
                  key={member.id}
                  className="bg-card border border-border rounded-lg p-4 flex items-center justify-between"
                >
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                        <span className="text-sm font-medium text-primary">
                          {member.name.charAt(0)}
                        </span>
                      </div>
                      <span
                        className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-card ${
                          statusColors[member.status]
                        }`}
                      />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">{member.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {roleLabels[member.role]} • {statusLabels[member.status]}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-foreground">{member.messageCount} msgs</p>
                    <p className="text-xs text-muted-foreground">{member.lastActive}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="alerts" className="mt-6">
          <AlertsScreen
            alerts={alerts}
            translations={{
              alerts: translations.alerts,
              markAsRead: translations.markAsRead,
              markAllRead: translations.markAllRead,
              noAlerts: translations.noAlerts,
              dismiss: translations.dismiss,
            }}
            onMarkAsRead={handleMarkAsRead}
            onMarkAllRead={handleMarkAllRead}
            onDismiss={handleDismissAlert}
          />
        </TabsContent>

        <TabsContent value="notes" className="mt-6">
          <NotesScreen
            notes={notes}
            translations={{
              notes: translations.notes,
              addNote: translations.addNote,
              noNotes: translations.noNotes,
              pinned: translations.pinned,
              save: translations.save,
              cancel: translations.cancel,
              edit: translations.edit,
              delete: translations.delete,
              newNotePlaceholder: translations.newNotePlaceholder,
            }}
            onAddNote={handleAddNote}
            onDeleteNote={handleDeleteNote}
            onTogglePin={handleTogglePin}
            onEditNote={handleEditNote}
          />
        </TabsContent>

        <TabsContent value="settings" className="mt-6">
          <SettingsScreen
            translations={{
              settings: translations.settings,
              notifications: translations.notificationsLabel,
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
              save: translations.save,
            }}
            settings={groupSettings}
            onSettingsChange={handleSettingsChange}
            onDeleteGroup={() => {}}
          />
        </TabsContent>
      </Tabs>
    </div>
  );
}
