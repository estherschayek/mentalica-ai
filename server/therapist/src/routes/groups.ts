import { Router, type Request, type Response } from "express"
import { prisma } from "../lib/prisma"
import { randomUUID } from "crypto"

const router = Router()

type MemberStatus = "candidate" | "confirmed" | "rejected"
type IncomingMember = {
  name?: string
  email?: string
  phone?: string
}

function splitName(fullName: string) {
  const cleaned = (fullName || "").trim()
  if (!cleaned) return { firstName: "Unknown", lastName: "User", nickname: "unknown" }
  const parts = cleaned.split(/\s+/)
  const firstName = parts[0] || "Unknown"
  const lastName = parts.slice(1).join(" ") || "User"
  return { firstName, lastName, nickname: cleaned }
}

async function ensureUsersByMembers(members: IncomingMember[]) {
  const emails = Array.from(
    new Set(
      members
        .map((m) => (m.email || "").trim().toLowerCase())
        .filter((email) => email.length > 0)
    )
  )
  const userIds: string[] = []
  for (const email of emails) {
    const source = members.find((m) => (m.email || "").trim().toLowerCase() === email)
    const name = source?.name || "Unknown User"
    const phone = source?.phone || ""
    const { firstName, lastName, nickname } = splitName(name)
    const now = new Date()
    const fallbackDob = new Date(now.getFullYear() - 30, 0, 1)
    const user = await prisma.users.upsert({
      where: { email },
      update: {
        firstName,
        lastName,
        nickname,
        phoneNumber: phone,
        updatedAt: now,
      },
      create: {
        id: randomUUID(),
        firstName,
        lastName,
        nickname,
        email,
        phoneNumber: phone,
        language: "en",
        passwordHash: "placeholder",
        dateOfBirth: fallbackDob,
        gender: "other",
        updatedAt: now,
      },
      select: { id: true },
    })
    userIds.push(user.id)
  }
  return userIds
}

function mapUserToMember(user: any) {
  const fullName = `${user.firstName ?? ""} ${user.lastName ?? ""}`.trim()
  return {
    id: user.id as string,
    name: fullName || (user.nickname as string) || "Unknown",
    email: (user.email as string) ?? "",
    phone: (user.phoneNumber as string) ?? "",
    role: "Member",
    joined: user.createdAt
      ? new Date(user.createdAt).toISOString().split("T")[0]
      : "",
    actions: 0,
    rejectedActions: 0,
    status: "confirmed" as MemberStatus,
    mentalProfile: null,
  }
}

function mapGroupToDto(group: any) {
  const members = (group.users_GroupMembers ?? []).map(mapUserToMember)
  const facilitator = group.users_groups_facilitatorIdTousers

  return {
    id: group.id as string,
    date: group.createdAt
      ? new Date(group.createdAt).toISOString().split("T")[0]
      : "",
    groupId: (group.id as string).slice(0, 8).toUpperCase(),
    groupTitle: group.name as string,
    description: group.description as string | undefined,
    groupType: ((group.groupType as string | undefined) ?? "chat") as "chat" | "video" | "mixed",
    groupStyle: ((group.groupStyle as string | undefined) ?? "open") as "closed" | "open",
    groupTarget:
      ((group.groupTarget as string | undefined) ??
        (group.distressType as string | undefined) ??
        "support") as "support" | "social" | "community" | "organization",
    facilitatorId: group.facilitatorId as string,
    facilitatorName: facilitator
      ? `${facilitator.firstName ?? ""} ${facilitator.lastName ?? ""}`.trim()
      : (group.facilitatorId as string),
    expectedMembers: (group.maxMembers as number) ?? 12,
    existingMembers: members.length,
    meetingSchedule: {
      day: (group.meetingDay as string | undefined) ?? "Monday",
      hour: (group.meetingHour as string | undefined) ?? "10:00",
    },
    numberOfMembers: members.length,
    lastGroupMeeting: group.updatedAt
      ? new Date(group.updatedAt).toISOString().split("T")[0]
      : "",
    videoMeetingDurationMinutes:
      group.videoMeetingDurationMinutes != null ? Number(group.videoMeetingDurationMinutes) : 60,
    monthlyPrice: group.monthlyPrice != null ? Number(group.monthlyPrice) : 150,
    members,
  }
}

router.get("/", async (req: Request, res: Response) => {
  try {
    const therapistId = typeof req.query.therapistId === "string" ? req.query.therapistId : undefined
    const facilitatorUser = therapistId
      ? await prisma.users.findUnique({
          where: { id: therapistId },
          select: { id: true },
        })
      : null
    // If frontend sends a non-existing placeholder ID (e.g. FAC-001), avoid
    // filtering everything out and return available groups instead.
    const effectiveFacilitatorId = facilitatorUser?.id

    const groups = await prisma.groups.findMany({
      where: effectiveFacilitatorId
        ? { facilitatorId: effectiveFacilitatorId }
        : undefined,
      orderBy: { createdAt: "desc" },
      include: {
        users_groups_facilitatorIdTousers: true,
        users_GroupMembers: true,
      },
    })

    res.json(groups.map(mapGroupToDto))
  } catch (error) {
    console.error("[GET /api/groups] Error:", error)
    res.status(500).json({ error: "Failed to load groups" })
  }
})

router.post("/", async (req: Request, res: Response) => {
  try {
    const body = req.body as any
    const {
      title,
      description,
      groupType,
      groupStyle,
      groupTarget,
      facilitatorId,
      facilitator,
      expectedMembers,
      meetingDay,
      meetingHour,
      existingMembers,
      therapistId,
      videoMeetingDurationMinutes,
      monthlyPrice,
    } = body as {
      title: string
      description?: string
      groupType: "chat" | "video" | "mixed"
      groupStyle: "closed" | "open"
      groupTarget: "support" | "social" | "community" | "organization"
      facilitatorId: string
      facilitator: string
      expectedMembers: number
      meetingDay: string
      meetingHour: string
      existingMembers: { name: string; email: string; phone: string }[]
      therapistId?: string
      videoMeetingDurationMinutes?: number
      monthlyPrice?: number
    }

    const facilitatorUser = await prisma.users.findFirst({
      where: facilitatorId ? { id: facilitatorId } : undefined,
      select: { id: true },
    })
    const fallbackFacilitator = await prisma.users.findFirst({
      select: { id: true },
      orderBy: { createdAt: "asc" },
    })
    const facilitatorIdToUse = facilitatorUser?.id ?? fallbackFacilitator?.id
    if (!facilitatorIdToUse) {
      res.status(400).json({ error: "No facilitator user exists in database" })
      return
    }

    const now = new Date()
    const memberIds = await ensureUsersByMembers(existingMembers ?? [])

    const group = await prisma.groups.create({
      data: {
        id: randomUUID(),
        name: title,
        description: description || undefined,
        facilitatorId: facilitatorIdToUse,
        groupType: groupType ?? "chat",
        groupStyle: groupStyle ?? "open",
        groupTarget: groupTarget ?? "support",
        meetingDay: meetingDay ?? "Monday",
        meetingHour: meetingHour ?? "10:00",
        distressType: groupTarget ?? "support",
        ageGroup: "adults",
        genderFilter: "all",
        maxMembers: expectedMembers || 12,
        isActive: true,
        videoMeetingDurationMinutes:
          videoMeetingDurationMinutes !== undefined
            ? Number(videoMeetingDurationMinutes)
            : undefined,
        monthlyPrice: monthlyPrice !== undefined ? Number(monthlyPrice) : undefined,
        tags: [],
        updatedAt: now,
        users_GroupMembers:
          memberIds.length > 0
            ? {
                connect: memberIds.map((id) => ({ id })),
              }
            : undefined,
      },
      include: {
        users_groups_facilitatorIdTousers: true,
        users_GroupMembers: true,
      },
    })

    res.status(201).json(mapGroupToDto(group))
  } catch (error) {
    console.error("[POST /api/groups] Error:", error)
    res.status(500).json({ error: "Failed to create group" })
  }
})

router.get("/:id", async (req: Request, res: Response) => {
  try {
    const groupId = req.params.id
    const group = await prisma.groups.findUnique({
      where: { id: groupId },
      include: {
        users_groups_facilitatorIdTousers: true,
        users_GroupMembers: true,
      },
    })

    if (!group) {
      res.status(404).json({ error: "Group not found" })
      return
    }

    res.json(mapGroupToDto(group))
  } catch (error) {
    console.error("[GET /api/groups/:id] Error:", error)
    res.status(500).json({ error: "Failed to load group" })
  }
})

router.patch("/:id", async (req: Request, res: Response) => {
  try {
    const groupId = req.params.id
    const body = req.body as any
    const now = new Date()
    const incomingMembers: IncomingMember[] = Array.isArray(body.members) ? body.members : []
    const memberIds = await ensureUsersByMembers(incomingMembers)
    const existingGroup = await prisma.groups.findUnique({
      where: { id: groupId },
      include: { users_GroupMembers: { select: { id: true } } },
    })
    if (!existingGroup) {
      res.status(404).json({ error: "Group not found" })
      return
    }
    const existingMemberIds = new Set(existingGroup.users_GroupMembers.map((u) => u.id))
    const incomingMemberIds = new Set(memberIds)
    const removedMemberIds = [...existingMemberIds].filter((id) => !incomingMemberIds.has(id))
    const updated = await prisma.groups.update({
      where: { id: groupId },
      data: {
        name: body.groupTitle ?? undefined,
        description: body.description ?? undefined,
        facilitatorId: body.facilitatorId ?? undefined,
        groupType: body.groupType ?? undefined,
        groupStyle: body.groupStyle ?? undefined,
        groupTarget: body.groupTarget ?? undefined,
        meetingDay: body.meetingSchedule?.day ?? undefined,
        meetingHour: body.meetingSchedule?.hour ?? undefined,
        maxMembers:
          body.expectedMembers !== undefined ? Number(body.expectedMembers) : undefined,
        videoMeetingDurationMinutes:
          body.videoMeetingDurationMinutes !== undefined
            ? Number(body.videoMeetingDurationMinutes)
            : undefined,
        monthlyPrice: body.monthlyPrice !== undefined ? Number(body.monthlyPrice) : undefined,
        updatedAt: now,
        users_GroupMembers: Array.isArray(body.members)
          ? {
              set: memberIds.map((id) => ({ id })),
            }
          : undefined,
      },
      include: {
        users_groups_facilitatorIdTousers: true,
        users_GroupMembers: true,
      },
    })

    // Cleanup orphan users removed from this group:
    // keep users that still belong to any other group or facilitate one.
    for (const removedUserId of removedMemberIds) {
      const groupsAsMember = await prisma.groups.count({
        where: { users_GroupMembers: { some: { id: removedUserId } } },
      })
      const groupsAsFacilitator = await prisma.groups.count({
        where: { facilitatorId: removedUserId },
      })
      if (groupsAsMember === 0 && groupsAsFacilitator === 0) {
        await prisma.users.delete({ where: { id: removedUserId } }).catch(() => {
          // best effort cleanup; ignore race conditions
        })
      }
    }

    res.json(mapGroupToDto(updated))
  } catch (error) {
    console.error("[PATCH /api/groups/:id] Error:", error)
    res.status(500).json({ error: "Failed to update group" })
  }
})

router.delete("/:id", async (req: Request, res: Response) => {
  try {
    const groupId = req.params.id
    await prisma.groups.delete({ where: { id: groupId } })
    res.json({ success: true })
  } catch (error) {
    console.error("[DELETE /api/groups/:id] Error:", error)
    res.status(500).json({ error: "Failed to delete group" })
  }
})

export default router

