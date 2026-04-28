import type { DashboardStats, FlaggedMessageItem, Message, ModerationResult, UrgentAlert } from "../types.ts"

const alertsStore: UrgentAlert[] = [
  {
    id: "alert-1",
    groupId: "group-1",
    userId: "2",
    userName: "Jordan K.",
    message: "I am feeling extremely overwhelmed and cannot cope right now.",
    timestamp: "2026-02-23T08:45:00",
    status: "pending",
  },
  {
    id: "alert-2",
    groupId: "group-1",
    userId: "5",
    userName: "Sam W.",
    message: "Having very dark thoughts today. Need to speak with someone urgently.",
    timestamp: "2026-02-22T22:30:00",
    status: "acknowledged",
    acknowledgedBy: "facilitator-1",
    acknowledgedAt: "2026-02-22T22:35:00",
  },
  {
    id: "alert-3",
    groupId: "group-1",
    userId: "7",
    userName: "Dana R.",
    message: "Panic attack. Cannot breathe properly.",
    timestamp: "2026-02-22T15:10:00",
    status: "resolved",
    acknowledgedBy: "facilitator-1",
    acknowledgedAt: "2026-02-22T15:12:00",
    resolvedAt: "2026-02-22T15:45:00",
    notes: "Called member directly. Guided through breathing exercise. Feeling stable now.",
  },
]

const flaggedMessagesStore: FlaggedMessageItem[] = [
  {
    message: {
      id: "flagged-1",
      groupId: "group-1",
      senderId: "5",
      senderName: "Sam W.",
      text: "I do not see the point of continuing anymore.",
      originalLocale: "en",
      translations: { en: "I do not see the point of continuing anymore." },
      timestamp: "2026-02-23T07:30:00",
      status: "flagged",
      isOwn: false,
    } as Message,
    moderationResult: {
      safe: false,
      flags: ["crisis_language", "self_harm"],
      severity: "high",
      confidence: 0.92,
      suggestedAction: "alert_facilitator",
      explanation: "Message contains potential crisis language indicating hopelessness. Immediate facilitator review recommended.",
    } as ModerationResult,
    senderName: "Sam W.",
    groupName: "Mindful Connections",
  },
  {
    message: {
      id: "flagged-2",
      groupId: "group-1",
      senderId: "3",
      senderName: "Riley T.",
      text: "My doctor changed my medication and shared their personal phone number with me.",
      originalLocale: "en",
      translations: { en: "My doctor changed my medication and shared their personal phone number with me." },
      timestamp: "2026-02-22T16:20:00",
      status: "flagged",
      isOwn: false,
    } as Message,
    moderationResult: {
      safe: false,
      flags: ["personal_info"],
      severity: "medium",
      confidence: 0.78,
      suggestedAction: "flag_for_review",
      explanation: "Message may contain personal contact information. Review to ensure no private data is shared in group.",
    } as ModerationResult,
    senderName: "Riley T.",
    groupName: "Mindful Connections",
  },
]

export async function createUrgentAlert(groupId: string, message: string): Promise<UrgentAlert> {
  const alert: UrgentAlert = {
    id: Date.now().toString(),
    groupId,
    userId: "current",
    userName: "You",
    message,
    timestamp: new Date().toISOString(),
    status: "pending",
  }
  alertsStore.unshift(alert)
  return alert
}

export async function getAlerts(groupId?: string, status?: string): Promise<UrgentAlert[]> {
  return alertsStore.filter((a) => {
    if (groupId && a.groupId !== groupId) return false
    if (status && a.status !== status) return false
    return true
  })
}

export async function updateAlert(alertId: string, update: { status: string; notes?: string }): Promise<UrgentAlert | null> {
  const idx = alertsStore.findIndex((a) => a.id === alertId)
  if (idx === -1) return null

  const current = alertsStore[idx]
  const next: UrgentAlert = {
    ...current,
    status: update.status as UrgentAlert["status"],
    notes: update.notes ?? current.notes,
  }

  if (update.status === "acknowledged" && !current.acknowledgedAt) {
    next.acknowledgedBy = current.acknowledgedBy ?? "facilitator-1"
    next.acknowledgedAt = new Date().toISOString()
  }
  if (update.status === "resolved" && !current.resolvedAt) {
    next.resolvedAt = new Date().toISOString()
    next.acknowledgedBy = current.acknowledgedBy ?? "facilitator-1"
    next.acknowledgedAt = current.acknowledgedAt ?? new Date().toISOString()
  }

  alertsStore[idx] = next
  return next
}

export async function getDashboardStats(): Promise<DashboardStats> {
  return {
    activeGroups: 3,
    totalMembers: 24,
    onlineNow: 5,
    pendingAlerts: alertsStore.filter((a) => a.status === "pending").length,
    flaggedMessages: flaggedMessagesStore.length,
    messagesLast24h: 47,
  }
}

export async function getFlaggedMessages(): Promise<FlaggedMessageItem[]> {
  return flaggedMessagesStore
}
