/** Mirrors `frontend/lib/mock-data.ts` group metadata for server-side lookups (e.g. sender names). */

export interface Member {
  id: string
  name: string
  avatar: string
  isOnline: boolean
  joinedDate: string
  lastActive: string
}

export interface Facilitator {
  name: string
  email: string
  avatar: string
  isOnline: boolean
}

export interface GroupInfo {
  name: string
  description: string
  facilitator: Facilitator
  members: Member[]
}

export const mockGroup: GroupInfo = {
  name: "Mindful Connections",
  description: "A safe space for sharing experiences and supporting each other through anxiety and stress.",
  facilitator: {
    name: "Dr. Sarah Cohen",
    email: "sarah.cohen@mentalica.com",
    avatar: "/placeholder.svg?height=40&width=40",
    isOnline: true,
  },
  members: [
    {
      id: "1",
      name: "Alex M.",
      avatar: "/placeholder.svg?height=36&width=36",
      isOnline: true,
      joinedDate: "2025-11-15",
      lastActive: "2026-02-23T14:30:00",
    },
    {
      id: "2",
      name: "Jordan K.",
      avatar: "/placeholder.svg?height=36&width=36",
      isOnline: true,
      joinedDate: "2025-12-01",
      lastActive: "2026-02-23T14:25:00",
    },
    {
      id: "3",
      name: "Riley T.",
      avatar: "/placeholder.svg?height=36&width=36",
      isOnline: false,
      joinedDate: "2026-01-10",
      lastActive: "2026-02-22T20:15:00",
    },
    {
      id: "4",
      name: "Morgan L.",
      avatar: "/placeholder.svg?height=36&width=36",
      isOnline: true,
      joinedDate: "2025-10-20",
      lastActive: "2026-02-23T13:45:00",
    },
    {
      id: "5",
      name: "Sam W.",
      avatar: "/placeholder.svg?height=36&width=36",
      isOnline: false,
      joinedDate: "2026-01-25",
      lastActive: "2026-02-21T18:00:00",
    },
    {
      id: "6",
      name: "Casey N.",
      avatar: "/placeholder.svg?height=36&width=36",
      isOnline: true,
      joinedDate: "2025-11-30",
      lastActive: "2026-02-23T14:10:00",
    },
    {
      id: "7",
      name: "Dana R.",
      avatar: "/placeholder.svg?height=36&width=36",
      isOnline: false,
      joinedDate: "2026-02-05",
      lastActive: "2026-02-20T09:30:00",
    },
    {
      id: "8",
      name: "Taylor P.",
      avatar: "/placeholder.svg?height=36&width=36",
      isOnline: true,
      joinedDate: "2025-12-15",
      lastActive: "2026-02-23T14:28:00",
    },
  ],
}
