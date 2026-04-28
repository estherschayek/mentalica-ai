"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  Users,
  MessageSquare,
  AlertTriangle,
  Shield,
  ArrowLeft,
  Clock,
  CheckCircle2,
  Eye,
  Ban,
  Wifi,
  ShieldAlert,
} from "lucide-react"
import type { DashboardStats, UrgentAlert, FlaggedMessageItem, User } from "@/lib/types"
import * as api from "@/lib/api"

// ---------------------------------------------------------------------------
// Stats Card
// ---------------------------------------------------------------------------

function StatCard({
  title,
  value,
  icon: Icon,
  accent,
}: {
  title: string
  value: number
  icon: React.ElementType
  accent?: "destructive" | "primary" | "online"
}) {
  const iconColorMap = {
    destructive: "text-destructive",
    primary: "text-primary",
    online: "text-online",
  }
  const bgColorMap = {
    destructive: "bg-destructive/10",
    primary: "bg-primary/10",
    online: "bg-online/10",
  }

  return (
    <Card>
      <CardContent className="flex items-center gap-4 p-4">
        <div
          className={`flex size-12 shrink-0 items-center justify-center rounded-xl ${
            accent ? bgColorMap[accent] : "bg-muted"
          }`}
        >
          <Icon className={`size-6 ${accent ? iconColorMap[accent] : "text-muted-foreground"}`} />
        </div>
        <div>
          <p className="text-sm text-muted-foreground">{title}</p>
          <p className="text-2xl font-bold text-foreground">{value}</p>
        </div>
      </CardContent>
    </Card>
  )
}

// ---------------------------------------------------------------------------
// Alert Item
// ---------------------------------------------------------------------------

function AlertItem({
  alert,
  onAcknowledge,
  onResolve,
}: {
  alert: UrgentAlert
  onAcknowledge: (id: string) => void
  onResolve: (id: string) => void
}) {
  const statusConfig = {
    pending: { label: "Pending", variant: "destructive" as const, icon: AlertTriangle },
    acknowledged: { label: "Acknowledged", variant: "secondary" as const, icon: Eye },
    resolved: { label: "Resolved", variant: "outline" as const, icon: CheckCircle2 },
  }

  const config = statusConfig[alert.status]
  const StatusIcon = config.icon

  return (
    <div className="flex flex-col gap-3 rounded-lg border border-border p-4">
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2">
          <StatusIcon
            className={`size-4 ${
              alert.status === "pending"
                ? "text-destructive"
                : alert.status === "acknowledged"
                  ? "text-primary"
                  : "text-online"
            }`}
          />
          <span className="text-sm font-semibold text-foreground">{alert.userName}</span>
          <Badge variant={config.variant}>{config.label}</Badge>
        </div>
        <time className="text-xs text-muted-foreground whitespace-nowrap">
          {new Date(alert.timestamp).toLocaleString()}
        </time>
      </div>
      <p className="text-sm text-foreground leading-relaxed">{alert.message}</p>
      {alert.notes && (
        <p className="text-xs text-muted-foreground italic border-l-2 border-primary pl-3">
          {alert.notes}
        </p>
      )}
      <div className="flex gap-2">
        {alert.status === "pending" && (
          <Button size="sm" variant="outline" onClick={() => onAcknowledge(alert.id)}>
            <Eye className="size-3.5 mr-1.5" />
            Acknowledge
          </Button>
        )}
        {(alert.status === "pending" || alert.status === "acknowledged") && (
          <Button size="sm" onClick={() => onResolve(alert.id)}>
            <CheckCircle2 className="size-3.5 mr-1.5" />
            Resolve
          </Button>
        )}
      </div>
    </div>
  )
}

// ---------------------------------------------------------------------------
// Flagged Message Item
// ---------------------------------------------------------------------------

function FlaggedItem({
  item,
  onApprove,
  onRemove,
}: {
  item: FlaggedMessageItem
  onApprove: (id: string) => void
  onRemove: (id: string) => void
}) {
  const severityColors = {
    low: "bg-muted text-muted-foreground",
    medium: "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400",
    high: "bg-destructive/10 text-destructive",
    critical: "bg-destructive text-destructive-foreground",
  }

  return (
    <div className="flex flex-col gap-3 rounded-lg border border-border p-4">
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-sm font-semibold text-foreground">{item.senderName}</span>
          <span className="text-xs text-muted-foreground">in {item.groupName}</span>
        </div>
        <Badge className={severityColors[item.moderationResult.severity]}>
          {item.moderationResult.severity.toUpperCase()}
        </Badge>
      </div>
      <p className="text-sm text-foreground leading-relaxed bg-muted/50 rounded-md p-3">
        {item.message.text}
      </p>
      <p className="text-xs text-muted-foreground leading-relaxed">
        <Shield className="size-3 inline mr-1" />
        {item.moderationResult.explanation}
      </p>
      <div className="flex items-center gap-2 flex-wrap">
        {item.moderationResult.flags.map((flag) => (
          <Badge key={flag} variant="outline" className="text-xs">
            {flag.replace(/_/g, " ")}
          </Badge>
        ))}
      </div>
      <div className="flex gap-2">
        <Button size="sm" variant="outline" onClick={() => onApprove(item.message.id)}>
          <CheckCircle2 className="size-3.5 mr-1.5" />
          Approve
        </Button>
        <Button size="sm" variant="destructive" onClick={() => onRemove(item.message.id)}>
          <Ban className="size-3.5 mr-1.5" />
          Remove
        </Button>
      </div>
    </div>
  )
}

// ---------------------------------------------------------------------------
// Member Row
// ---------------------------------------------------------------------------

function MemberRow({ member }: { member: User }) {
  return (
    <div className="flex items-center gap-3 rounded-lg px-3 py-2.5 hover:bg-muted/50 transition-colors">
      <div className="relative">
        <Avatar className="size-9">
          <AvatarImage src={member.avatar} alt={member.name} />
          <AvatarFallback className="text-xs bg-primary/10 text-primary">
            {member.name.split(" ").map((n) => n[0]).join("")}
          </AvatarFallback>
        </Avatar>
        <span
          className={`absolute bottom-0 right-0 size-2.5 rounded-full border-2 border-card ${
            member.isOnline ? "bg-online" : "bg-muted-foreground/40"
          }`}
        />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-foreground truncate">{member.name}</p>
        <p className="text-xs text-muted-foreground">
          {member.isOnline ? "Online" : `Last seen ${new Date(member.lastActive).toLocaleDateString()}`}
        </p>
      </div>
      <div className="text-right">
        <p className="text-xs text-muted-foreground">
          Joined {new Date(member.joinedDate).toLocaleDateString()}
        </p>
      </div>
    </div>
  )
}

// ---------------------------------------------------------------------------
// Main Dashboard
// ---------------------------------------------------------------------------

export default function FacilitatorDashboard() {
  const [stats, setStats] = useState<DashboardStats | null>(null)
  const [alerts, setAlerts] = useState<UrgentAlert[]>([])
  const [flaggedMessages, setFlaggedMessages] = useState<FlaggedMessageItem[]>([])
  const [members, setMembers] = useState<User[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    async function loadDashboard() {
      setIsLoading(true)
      try {
        const [statsRes, alertsRes, flaggedRes, membersRes] = await Promise.all([
          api.fetchDashboardStats(),
          api.fetchAlerts(),
          api.fetchFlaggedMessages(),
          api.getMembers("group-1"),
        ])
        if (statsRes.success) setStats(statsRes.data)
        if (alertsRes.success) setAlerts(alertsRes.data)
        if (flaggedRes.success) setFlaggedMessages(flaggedRes.data)
        if (membersRes.success) setMembers(membersRes.data)
      } finally {
        setIsLoading(false)
      }
    }
    loadDashboard()
  }, [])

  const handleAcknowledge = async (alertId: string) => {
    await api.updateAlert(alertId, { status: "acknowledged" })
    setAlerts((prev) =>
      prev.map((a) =>
        a.id === alertId
          ? { ...a, status: "acknowledged", acknowledgedAt: new Date().toISOString() }
          : a
      )
    )
  }

  const handleResolve = async (alertId: string) => {
    await api.updateAlert(alertId, { status: "resolved" })
    setAlerts((prev) =>
      prev.map((a) =>
        a.id === alertId
          ? { ...a, status: "resolved", resolvedAt: new Date().toISOString() }
          : a
      )
    )
  }

  const handleApproveMessage = (messageId: string) => {
    setFlaggedMessages((prev) => prev.filter((f) => f.message.id !== messageId))
  }

  const handleRemoveMessage = (messageId: string) => {
    setFlaggedMessages((prev) => prev.filter((f) => f.message.id !== messageId))
  }

  if (isLoading) {
    return (
      <div className="flex h-dvh items-center justify-center bg-background">
        <div className="size-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    )
  }

  return (
    <div className="min-h-dvh bg-background">
      {/* Header */}
      <header className="sticky top-0 z-10 border-b border-border bg-card/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3 lg:px-8">
          <Link href="/" className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft className="size-4" />
            <span className="text-sm">Back to Chat</span>
          </Link>
          <div className="flex-1" />
          <div className="flex items-center gap-3">
            <Avatar className="size-8">
              <AvatarImage src="/placeholder.svg?height=32&width=32" alt="Dr. Sarah Cohen" />
              <AvatarFallback className="text-xs bg-primary/10 text-primary">SC</AvatarFallback>
            </Avatar>
            <div className="hidden sm:block">
              <p className="text-sm font-medium text-foreground">Dr. Sarah Cohen</p>
              <p className="text-xs text-muted-foreground">Facilitator</p>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-6 lg:px-8">
        {/* Title */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-foreground text-balance">Facilitator Dashboard</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Mindful Connections group overview
          </p>
        </div>

        {/* Stats Grid */}
        {stats && (
          <div className="grid grid-cols-2 gap-3 mb-6 lg:grid-cols-3 xl:grid-cols-6">
            <StatCard title="Active Groups" value={stats.activeGroups} icon={MessageSquare} accent="primary" />
            <StatCard title="Total Members" value={stats.totalMembers} icon={Users} />
            <StatCard title="Online Now" value={stats.onlineNow} icon={Wifi} accent="online" />
            <StatCard title="Pending Alerts" value={stats.pendingAlerts} icon={AlertTriangle} accent="destructive" />
            <StatCard title="Flagged Messages" value={stats.flaggedMessages} icon={ShieldAlert} accent="destructive" />
            <StatCard title="Messages (24h)" value={stats.messagesLast24h} icon={Clock} />
          </div>
        )}

        {/* Main Content Grid */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Urgent Alerts */}
          <Card className="lg:col-span-2">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-base">
                <AlertTriangle className="size-4 text-destructive" />
                Urgent Alerts
                {alerts.filter((a) => a.status === "pending").length > 0 && (
                  <Badge variant="destructive" className="ml-auto">
                    {alerts.filter((a) => a.status === "pending").length} pending
                  </Badge>
                )}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ScrollArea className="max-h-80">
                <div className="flex flex-col gap-3">
                  {alerts.length === 0 ? (
                    <p className="text-sm text-muted-foreground text-center py-8">No urgent alerts</p>
                  ) : (
                    alerts.map((alert) => (
                      <AlertItem
                        key={alert.id}
                        alert={alert}
                        onAcknowledge={handleAcknowledge}
                        onResolve={handleResolve}
                      />
                    ))
                  )}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>

          {/* Flagged Messages */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-base">
                <Shield className="size-4 text-primary" />
                AI Flagged Messages
                {flaggedMessages.length > 0 && (
                  <Badge variant="secondary" className="ml-auto">
                    {flaggedMessages.length}
                  </Badge>
                )}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ScrollArea className="max-h-96">
                <div className="flex flex-col gap-3">
                  {flaggedMessages.length === 0 ? (
                    <p className="text-sm text-muted-foreground text-center py-8">No flagged messages</p>
                  ) : (
                    flaggedMessages.map((item) => (
                      <FlaggedItem
                        key={item.message.id}
                        item={item}
                        onApprove={handleApproveMessage}
                        onRemove={handleRemoveMessage}
                      />
                    ))
                  )}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>

          {/* Members */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-base">
                <Users className="size-4 text-primary" />
                Group Members
                <Badge variant="secondary" className="ml-auto">
                  {members.filter((m) => m.isOnline).length} online
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ScrollArea className="max-h-96">
                <div className="flex flex-col gap-1">
                  {members
                    .sort((a, b) => (a.isOnline === b.isOnline ? 0 : a.isOnline ? -1 : 1))
                    .map((member) => (
                      <MemberRow key={member.id} member={member} />
                    ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
