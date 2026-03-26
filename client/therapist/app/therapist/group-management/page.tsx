"use client"

import { Suspense } from "react"
import { useSearchParams } from "next/navigation"
import { useLocale } from "@/components/locale-provider"
import { useRouter } from "next/navigation"
import { TopBanner } from "@/components/top-banner"
import { GroupManagementContent } from "@/components/group-management-task/components/group-management/group-management-content"

function TherapistGroupManagementContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { t, locale } = useLocale()
  const handleMenuClick = (key: string) => {
    if (key === "back") {
      router.push("/therapist")
      return
    }
    if (key === "groupManagement") return
    router.push("/therapist")
  }

  return (
    <div className="min-h-screen bg-background">
      <TopBanner activeItem="groupManagement" onItemClick={handleMenuClick} />
      <main className="mx-auto max-w-7xl px-4 py-10">
        <GroupManagementContent
          initialShowNewGroup={searchParams.get("showNewGroup") === "1"}
          translations={{
            gmDate: t.gmDate,
            gmGroupId: t.gmGroupId,
            gmGroupTitle: t.gmGroupTitle,
            gmNoOfMembers: t.gmNoOfMembers,
            gmNoGroups: t.noGroups,
            gmLastGroupMeeting: t.gmLastGroupMeeting,
            gmVideoMeeting: (t as any).gmVideoMeeting ?? (locale === "he" ? "מפגש וידאו" : "Video meeting"),
            gmDuration: (t as any).gmDuration ?? (locale === "he" ? "משך" : "Duration"),
            gmMonthlyPrice: (t as any).gmMonthlyPrice ?? (locale === "he" ? "מחיר חודשי" : "Monthly price"),
            gmMinutes: (t as any).gmMinutes ?? (locale === "he" ? "דקות" : "minutes"),
            gmMembersList: t.gmMembersList,
            gmCloseList: t.gmCloseList,
            gmOpenList: t.gmOpenList,
            gmNoMembers: t.gmNoMembers,
            gmMemberName: t.gmMemberName,
            gmMemberRole: t.gmMemberRole,
            gmMemberJoined: t.gmMemberJoined,
            gmMemberActions: t.gmMemberActions,
            gmMemberRejectedActions: t.gmMemberRejectedActions,
            gmMemberStatus: t.gmMemberStatus,
            gmMemberProfile: t.gmMemberProfile,
            gmStatusCandidate: t.gmStatusCandidate,
            gmStatusConfirmed: t.gmStatusConfirmed,
            gmStatusRejected: t.gmStatusRejected,
            gmNewGroupHeading: t.gmNewGroupHeading,
            gmCancelNewGroup: t.gmCancelNewGroup,
            gmGroupTitleInput: t.gmGroupTitleInput,
            gmGroupTitlePlaceholder: t.gmGroupTitlePlaceholder,
            gmFacilitatorName: t.gmFacilitatorName,
            gmFacilitatorPlaceholder: t.gmFacilitatorPlaceholder,
            gmDescription: t.gmDescription,
            gmDescriptionPlaceholder: t.gmDescriptionPlaceholder,
            gmCreateGroup: t.gmCreateGroup,
            gmStartNewGroup: t.gmStartNewGroup,
            gmGroupType: t.gmGroupType,
            gmGroupTypeChat: t.gmGroupTypeChat,
            gmGroupTypeVideo: t.gmGroupTypeVideo,
            gmGroupTypeMixed: t.gmGroupTypeMixed,
            gmGroupStyle: t.gmGroupStyle,
            gmGroupStyleClosed: t.gmGroupStyleClosed,
            gmGroupStyleOpen: t.gmGroupStyleOpen,
            gmGroupTarget: t.gmGroupTarget,
            gmGroupTargetSupport: t.gmGroupTargetSupport,
            gmGroupTargetSocial: t.gmGroupTargetSocial,
            gmGroupTargetCommunity: t.gmGroupTargetCommunity,
            gmGroupTargetOrganization: t.gmGroupTargetOrganization,
            gmFacilitatorId: t.gmFacilitatorId,
            gmFacilitatorIdPlaceholder: t.gmFacilitatorIdPlaceholder,
            gmExpectedMembers: t.gmExpectedMembers,
            gmExpectedMembersPlaceholder: t.gmExpectedMembersPlaceholder,
            gmExistingMembers: t.gmExistingMembers,
            gmMeetingDays: t.gmMeetingDays,
            gmSelectDay: t.gmSelectDay,
            gmSelectHour: t.gmSelectHour,
            gmSunday: t.gmSunday,
            gmMonday: t.gmMonday,
            gmTuesday: t.gmTuesday,
            gmWednesday: t.gmWednesday,
            gmThursday: t.gmThursday,
            gmFriday: t.gmFriday,
            gmSaturday: t.gmSaturday,
            gmEnterGroupChat: t.gmEnterGroupChat,
            gmUpdateGroup: t.gmUpdateGroup,
            gmSelectFromWaitingList: t.gmSelectFromWaitingList,
            gmAddExistingMembers: t.gmAddExistingMembers,
            gmAddMember: t.gmAddMember,
            gmMemberNamePh: t.gmMemberNamePh,
            gmMemberRolePh: t.gmMemberRolePh,
            gmRemoveMember: t.gmRemoveMember,
            gmDeleteGroup: t.deleteGroupAction,
            gmDeleteGroupConfirm: t.deleteGroupDesc,
            groupManagement: t.groupManagement,
          }}
        />
      </main>
    </div>
  )
}

export default function TherapistGroupManagementPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-background" />}>
      <TherapistGroupManagementContent />
    </Suspense>
  )
}
