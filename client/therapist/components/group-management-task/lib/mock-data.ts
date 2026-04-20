export interface GroupMember {
  id: string;
  name: string;
  status: "online" | "offline" | "away" | "busy";
  lastActive: string;
  avatar?: string;
  role: "admin" | "moderator" | "member";
  messageCount: number;
  joinedAt: string;
}

export interface GroupAlert {
  id: string;
  type: "warning" | "error" | "info" | "success";
  title: string;
  message: string;
  timestamp: string;
  isRead: boolean;
  groupId: string;
}

export interface GroupNote {
  id: string;
  content: string;
  author: string;
  timestamp: string;
  groupId: string;
  isPinned: boolean;
}

export interface Group {
  id: string;
  name: string;
  description: string;
  memberCount: number;
  activeMembers: number;
  messageCount: number;
  lastActivity: string;
  status: "active" | "inactive" | "warning";
  members: GroupMember[];
  alerts: GroupAlert[];
  notes: GroupNote[];
  createdAt: string;
}

export const mockGroups: Group[] = [
  {
    id: "1",
    name: "Customer Support Team",
    description: "Main customer support channel for handling inquiries",
    memberCount: 24,
    activeMembers: 18,
    messageCount: 1542,
    lastActivity: "2 min ago",
    status: "active",
    createdAt: "2024-01-15",
    members: [
      { id: "m1", name: "John Smith", status: "online", lastActive: "Now", role: "admin", messageCount: 234, joinedAt: "2024-01-15" },
      { id: "m2", name: "Sarah Johnson", status: "online", lastActive: "Now", role: "moderator", messageCount: 189, joinedAt: "2024-01-20" },
      { id: "m3", name: "Mike Chen", status: "away", lastActive: "5 min ago", role: "member", messageCount: 145, joinedAt: "2024-02-01" },
      { id: "m4", name: "Emily Davis", status: "offline", lastActive: "1 hour ago", role: "member", messageCount: 98, joinedAt: "2024-02-15" },
      { id: "m5", name: "Alex Turner", status: "busy", lastActive: "Now", role: "member", messageCount: 167, joinedAt: "2024-03-01" },
    ],
    alerts: [
      { id: "a1", type: "warning", title: "High Volume", message: "Message volume is 50% higher than usual", timestamp: "10 min ago", isRead: false, groupId: "1" },
      { id: "a2", type: "info", title: "New Member", message: "Alex Turner joined the group", timestamp: "1 hour ago", isRead: true, groupId: "1" },
    ],
    notes: [
      { id: "n1", content: "Weekly meeting every Monday at 10 AM", author: "John Smith", timestamp: "2024-03-01", groupId: "1", isPinned: true },
      { id: "n2", content: "New escalation protocol in effect", author: "Sarah Johnson", timestamp: "2024-03-10", groupId: "1", isPinned: false },
    ],
  },
  {
    id: "2",
    name: "Sales Team",
    description: "Sales coordination and lead management",
    memberCount: 15,
    activeMembers: 12,
    messageCount: 892,
    lastActivity: "5 min ago",
    status: "active",
    createdAt: "2024-02-01",
    members: [
      { id: "m6", name: "David Wilson", status: "online", lastActive: "Now", role: "admin", messageCount: 312, joinedAt: "2024-02-01" },
      { id: "m7", name: "Lisa Anderson", status: "online", lastActive: "Now", role: "member", messageCount: 201, joinedAt: "2024-02-10" },
      { id: "m8", name: "Tom Brown", status: "offline", lastActive: "30 min ago", role: "member", messageCount: 156, joinedAt: "2024-02-20" },
    ],
    alerts: [
      { id: "a3", type: "success", title: "Target Reached", message: "Monthly sales target achieved", timestamp: "2 hours ago", isRead: false, groupId: "2" },
    ],
    notes: [
      { id: "n3", content: "Q2 targets have been updated", author: "David Wilson", timestamp: "2024-03-05", groupId: "2", isPinned: true },
    ],
  },
  {
    id: "3",
    name: "Technical Support",
    description: "Technical issues and bug reports handling",
    memberCount: 8,
    activeMembers: 3,
    messageCount: 456,
    lastActivity: "15 min ago",
    status: "warning",
    createdAt: "2024-01-20",
    members: [
      { id: "m9", name: "Kevin Lee", status: "online", lastActive: "Now", role: "admin", messageCount: 189, joinedAt: "2024-01-20" },
      { id: "m10", name: "Anna Martinez", status: "away", lastActive: "10 min ago", role: "member", messageCount: 134, joinedAt: "2024-02-05" },
    ],
    alerts: [
      { id: "a4", type: "error", title: "Response Time", message: "Average response time exceeds SLA", timestamp: "30 min ago", isRead: false, groupId: "3" },
      { id: "a5", type: "warning", title: "Backlog", message: "15 tickets pending review", timestamp: "1 hour ago", isRead: false, groupId: "3" },
    ],
    notes: [
      { id: "n4", content: "Priority system updated - check documentation", author: "Kevin Lee", timestamp: "2024-03-08", groupId: "3", isPinned: true },
    ],
  },
  {
    id: "4",
    name: "Marketing Team",
    description: "Marketing campaigns and content coordination",
    memberCount: 10,
    activeMembers: 0,
    messageCount: 234,
    lastActivity: "2 hours ago",
    status: "inactive",
    createdAt: "2024-02-15",
    members: [
      { id: "m11", name: "Rachel Green", status: "offline", lastActive: "2 hours ago", role: "admin", messageCount: 87, joinedAt: "2024-02-15" },
      { id: "m12", name: "Chris Evans", status: "offline", lastActive: "3 hours ago", role: "member", messageCount: 65, joinedAt: "2024-03-01" },
    ],
    alerts: [],
    notes: [
      { id: "n5", content: "Campaign launch scheduled for next week", author: "Rachel Green", timestamp: "2024-03-12", groupId: "4", isPinned: false },
    ],
  },
];

export const dashboardStats = {
  totalGroups: 4,
  totalMembers: 57,
  activeMembers: 33,
  totalMessages: 3124,
  averageResponseTime: "4.2 min",
  alertsCount: 5,
  unreadAlerts: 3,
};
