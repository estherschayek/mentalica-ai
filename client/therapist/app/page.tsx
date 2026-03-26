"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
// Therapist and Groups Facilitators Portal - Management Dashboard
import { useLocale } from "@/components/locale-provider"
import { TopBanner } from "@/components/top-banner"
import { ChatRouterBuilder } from "@/components/chat-routers/chat-router-builder"
import { GroupManagementContent } from "@/components/group-management-task/components/group-management/group-management-content"
import { ProfileUpdateContent } from "@/components/profile/profile-update-content"
import { RulesContent } from "@/components/rules/rules-content"
import { AiControlContent } from "@/components/ai-control/ai-control-content"
import { ChatRouterAdminContent } from "@/components/chat-router-admin/chat-router-admin-content"
import { ContactUsContent } from "@/components/contact-us/contact-us-content"
import { SupervisorDashboard } from "@/components/dashboard/supervisor-dashboard"
import type { ChatItem, ChatStep, ChatBranch, BranchPathSegment } from "@/lib/chat-types"
import { Users } from "lucide-react"

export default function Home() {
  const router = useRouter()
  const { t, locale } = useLocale()
  const [activeItem, setActiveItem] = useState<string | null>(null)
  const [chatItems, setChatItems] = useState<ChatItem[]>([])
  const [branchPath, setBranchPath] = useState<BranchPathSegment[]>([])

  const handleItemClick = (key: string) => {
    if (key === "back") {
      setActiveItem(null)
    } else if (key === "groupManagement") {
      router.push("/therapist/group-management")
    } else {
      setActiveItem(key)
    }
  }

  const handleAddStep = (step: ChatStep) => {
    setChatItems([...chatItems, { kind: "step", step }])
  }

  const handleAddBranch = (branch: ChatBranch) => {
    setChatItems([...chatItems, { kind: "branch", branch }])
  }

  const handleSelectBranch = (branchId: string, answerId: string) => {
    setBranchPath([...branchPath, { branchId, answerId }])
  }

  const handleGoBack = () => {
    setBranchPath(branchPath.slice(0, -1))
  }

  return (
    <div className="min-h-screen bg-background">
      <TopBanner activeItem={activeItem} onItemClick={handleItemClick} />

      <main className="mx-auto max-w-7xl px-4 py-10">
        {activeItem === "myProfile" ? (
          <ProfileUpdateContent
            t={{
              regPersonalDetails: t.regPersonalDetails,
              regProfessionalInfo: t.regProfessionalInfo,
              regFirstName: t.regFirstName,
              regFirstNamePh: t.regFirstNamePh,
              regLastName: t.regLastName,
              regLastNamePh: t.regLastNamePh,
              regPhone: t.regPhone,
              regPhonePh: t.regPhonePh,
              regPhoneError: t.regPhoneError,
              regOrganization: t.regOrganization,
              regSelectOrganization: t.regSelectOrganization,
              regEmail: t.regEmail,
              regEmailPh: t.regEmailPh,
              regPassword: t.regPassword,
              regPasswordPh: t.regPasswordPh,
              regEducation: t.regEducation,
              regEducationPh: t.regEducationPh,
              regAcademicDegree: t.regAcademicDegree,
              regSelectDegree: t.regSelectDegree,
              regDegreeBa: t.regDegreeBa,
              regDegreeMa: t.regDegreeMa,
              regDegreePhd: t.regDegreePhd,
              regDegreeMd: t.regDegreeMd,
              regYearsExperience: t.regYearsExperience,
              regSelectYears: t.regSelectYears,
              regCountryCode: t.regCountryCode,
              regSelectCountryCode: t.regSelectCountryCode,
              regCountry: t.regCountry,
              regSelectCountry: t.regSelectCountry,
              regCity: t.regCity,
              regCityPh: t.regCityPh,
              regCertificationNo: t.regCertificationNo,
              regCertificationPh: t.regCertificationPh,
              regMainSpecialization: t.regMainSpecialization,
              regSelectSpecializations: t.regSelectSpecializations,
              regSpecCbt: t.regSpecCbt,
              regSpecPsychodynamic: t.regSpecPsychodynamic,
              regSpecFamily: t.regSpecFamily,
              regSpecGroup: t.regSpecGroup,
              regSpecTrauma: t.regSpecTrauma,
              regSpecChild: t.regSpecChild,
              regWorkingMethodologies: t.regWorkingMethodologies,
              regSelectMethodologies: t.regSelectMethodologies,
              regMethodCbt: t.regMethodCbt,
              regMethodDbt: t.regMethodDbt,
              regMethodEmdr: t.regMethodEmdr,
              regMethodMindfulness: t.regMethodMindfulness,
              regMethodArt: t.regMethodArt,
              regMethodNarrative: t.regMethodNarrative,
              regLanguages: t.regLanguages,
              regSelectLanguages: t.regSelectLanguages,
              regPricing: t.regPricing,
              regCurrency: t.regCurrency,
              regSelectCurrency: t.regSelectCurrency,
              regFullSession: t.regFullSession,
              regFullSessionPh: t.regFullSessionPh,
              regShortSession: t.regShortSession,
              regShortSessionPh: t.regShortSessionPh,
              regVideoChat: t.regVideoChat,
              regGroupFacilitator: t.regGroupFacilitator,
              regChatRoutersBuilder: t.regChatRoutersBuilder,
              regYes: t.regYes,
              regNo: t.regNo,
              regProfilePhoto: t.regProfilePhoto,
              regUploadPhoto: t.regUploadPhoto,
              regChangePhoto: t.regChangePhoto,
              regUpdate: t.regUpdate,
              regFixFields: t.regFixFields,
              regUpdateSuccess: t.regUpdateSuccess,
              regOk: t.regOk,
            }}
          />
        ) : activeItem === "rulesTab" ? (
          <RulesContent
            locale={locale}
            translations={{
              rulesKeyword: t.rulesKeyword,
              rulesKeywordPlaceholder: t.rulesKeywordPlaceholder,
              rulesEmotion: t.rulesEmotion,
              rulesEmotionPlaceholder: t.rulesEmotionPlaceholder,
              rulesAiDirection: t.rulesAiDirection,
              rulesAiDirectionPlaceholder: t.rulesAiDirectionPlaceholder,
              rulesCancel: t.rulesCancel,
              rulesSaveLine: t.rulesSaveLine,
              rulesNotSet: t.rulesNotSet,
              rulesEdit: t.rulesEdit,
              rulesAddNewLine: t.rulesAddNewLine,
              rulesTab: t.rulesTab,
              // Speech Input
              startRecording: t.startRecording,
              stopRecording: t.stopRecording,
              send: t.send,
              cancel: t.cancel,
              listening: t.listening,
              speechNotSupported: t.speechNotSupported,
            }}
          />
        ) : activeItem === "aiControl" ? (
          <AiControlContent
            translations={{
              aiChatContent: t.aiChatContent,
              aiUserSays: t.aiUserSays,
              aiLlmAnswer: t.aiLlmAnswer,
              aiLlmAnswerPlaceholder: t.aiLlmAnswerPlaceholder,
              aiConfirm: t.aiConfirm,
              aiConfirmed: t.aiConfirmed,
              aiCorrect: t.aiCorrect,
              aiCorrected: t.aiCorrected,
              aiNextLine: t.aiNextLine,
              aiControl: t.aiControl,
            }}
          />
        ) : activeItem === "groupManagement" ? (
          <GroupManagementContent
            translations={{
              gmDate: t.gmDate,
              gmGroupId: t.gmGroupId,
              gmGroupTitle: t.gmGroupTitle,
              gmNoOfMembers: t.gmNoOfMembers,
              gmNoGroups: t.noGroups,
              gmLastGroupMeeting: t.gmLastGroupMeeting,
              gmVideoMeeting: (t as any).gmVideoMeeting ?? "Video meeting",
              gmDuration: (t as any).gmDuration ?? "Duration",
              gmMonthlyPrice: (t as any).gmMonthlyPrice ?? "Monthly price",
              gmMinutes: (t as any).gmMinutes ?? "minutes",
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
        ) : activeItem === "chatRoutersAdmin" ? (
          <ChatRouterAdminContent
            translations={{
              chatRoutersAdmin: t.chatRoutersAdmin,
              craSubtitle: t.craSubtitle,
              craCreateNew: t.craCreateNew,
              craMyChats: t.craMyChats,
              craSearchChats: t.craSearchChats,
              craPrimaryIssue: t.craPrimaryIssue,
              craSecondaryIssue: t.craSecondaryIssue,
              craGender: t.craGender,
              craAgeGroup: t.craAgeGroup,
              craCreateBtn: t.craCreateBtn,
              craCancel: t.craCancel,
              craCancelTitle: t.craCancelTitle,
              craCancelDesc: t.craCancelDesc,
              craYes: t.craYes,
              craNo: t.craNo,
              craSearch: t.craSearch,
              craDelete: t.craDelete,
              craAnyContent: t.craAnyContent,
              craSelectPrimary: t.craSelectPrimary,
              craSelectSecondary: t.craSelectSecondary,
              craSelectGender: t.craSelectGender,
              craSelectAge: t.craSelectAge,
              craNoChats: t.craNoChats,
              craNoChatsYet: t.craNoChatsYet,
              craNoChatsYetDesc: t.craNoChatsYetDesc,
              craNoResults: t.craNoResults,
              craNoResultsDesc: t.craNoResultsDesc,
              craDeleteTitle: t.craDeleteTitle,
              craDeleteDesc: t.craDeleteDesc,
              craEnterSearch: t.craEnterSearch,
              craMale: t.craMale,
              craFemale: t.craFemale,
              craNonBinary: t.craNonBinary,
              craPreferNot: t.craPreferNot,
              craAge0_17: t.craAge0_17,
              craAge18_24: t.craAge18_24,
              craAge25_34: t.craAge25_34,
              craAge35_44: t.craAge35_44,
              craAge45_54: t.craAge45_54,
              craAge55_64: t.craAge55_64,
              craAge65Plus: t.craAge65Plus,
              craTechSupport: t.craTechSupport,
              craBilling: t.craBilling,
              craAccountMgmt: t.craAccountMgmt,
              craGeneralInq: t.craGeneralInq,
              craComplaints: t.craComplaints,
              craPassReset: t.craPassReset,
              craSoftwareInst: t.craSoftwareInst,
              craPaymentIssue: t.craPaymentIssue,
              craRefundReq: t.craRefundReq,
              craProfileUpdate: t.craProfileUpdate,
              craAccountClose: t.craAccountClose,
              craProductInfo: t.craProductInfo,
              craFeedback: t.craFeedback,
              craServiceQuality: t.craServiceQuality,
              craDeliveryIssue: t.craDeliveryIssue,
              craChatId: t.craChatId,
              craOpen: t.craOpen,
              craClose: t.craClose,
              craStatusOpen: t.craStatusOpen,
              craStatusClosed: t.craStatusClosed,
            }}
          />
        ) : activeItem === "contactUs" ? (
          <ContactUsContent
            locale={locale}
            translations={{
              contactUs: t.contactUs,
              contactSubtitle: t.contactSubtitle,
              contactEmail: t.contactEmail,
              contactEmailPlaceholder: t.contactEmailPlaceholder,
              contactMessage: t.contactMessage,
              contactMessagePlaceholder: t.contactMessagePlaceholder,
              contactSend: t.contactSend,
              contactSending: t.contactSending,
              contactSuccess: t.contactSuccess,
              contactSuccessDesc: t.contactSuccessDesc,
              // Speech Input
              startRecording: t.startRecording,
              stopRecording: t.stopRecording,
              send: t.send,
              cancel: t.cancel,
              listening: t.listening,
              speechNotSupported: t.speechNotSupported,
            }}
          />
        ) : activeItem === "groupDashboard" ? (
          <SupervisorDashboard
            translations={{
              groupDashboard: t.groupDashboard,
              dashboardSubtitle: t.dashboardSubtitle,
              totalGroups: t.totalGroups,
              activeMembers: t.activeMembers,
              totalMessages: t.totalMessages,
              avgResponseTime: t.avgResponseTime,
              searchGroups: t.searchGroups,
              allStatuses: t.allStatuses,
              active: t.active,
              inactive: t.inactive,
              warning: t.warning,
              sortBy: t.sortBy,
              name: t.dashboardName,
              activity: t.dashboardActivity,
              members: t.members,
              filters: t.filtersLabel,
              messages: t.messages,
              lastActivity: t.lastActivity,
              viewDetails: t.viewDetails,
              alerts: t.alerts,
              recentAlerts: t.recentAlerts,
              noAlerts: t.noAlertsMessage,
              noGroups: t.noGroups,
              back: t.back,
              close: t.close,
              overview: t.dashboardOverview,
              notes: t.notes,
              settings: t.settings,
              online: t.dashboardOnline,
              offline: t.dashboardOffline,
              away: t.dashboardAway,
              busy: t.dashboardBusy,
              admin: t.dashboardAdmin,
              moderator: t.dashboardModerator,
              member: t.dashboardMember,
              markAsRead: t.markAsRead,
              markAllRead: t.markAllRead,
              dismiss: t.dismissAlert,
              addNote: t.addNote,
              noNotes: t.noNotesYet,
              pinned: t.pinnedNote,
              save: t.save,
              cancel: t.cancel,
              edit: t.edit,
              delete: t.delete,
              newNotePlaceholder: t.newNotePlaceholder,
              notificationsLabel: t.notificationsLabel,
              notificationsDesc: t.notificationsDesc,
              emailAlerts: t.emailAlertsLabel,
              emailAlertsDesc: t.emailAlertsDesc,
              visibility: t.visibilityLabel,
              visibilityDesc: t.visibilityDesc,
              public: t.publicVisibility,
              private: t.privateVisibility,
              membersOnly: t.membersOnlyVisibility,
              dangerZone: t.dangerZone,
              deleteGroup: t.deleteGroupAction,
              deleteGroupDesc: t.deleteGroupDesc,
            }}
          />
        ) : activeItem === "chatRouterBuilder" ? (
          <ChatRouterBuilder
            locale={locale}
            translations={{
              chatRoutersBuilder: t.chatRoutersBuilder,
              editChatSteps: t.editChatSteps,
              createChatBranching: t.createChatBranching,
              presentChatSteps: t.presentChatSteps,
              selectStepType: t.selectStepType,
              selectStepSubject: t.selectStepSubject,
              mainContext: t.mainContext,
              subContext: t.subContext,
              contextEmotionalState: t.contextEmotionalState,
              contextRelationships: t.contextRelationships,
              contextPersonalNeeds: t.contextPersonalNeeds,
              subAnxiety: t.subAnxiety,
              subDepression: t.subDepression,
              subLoneliness: t.subLoneliness,
              subAnger: t.subAnger,
              subIdentity: t.subIdentity,
              subShameGuilty: t.subShameGuilty,
              subConfusion: t.subConfusion,
              subHome: t.subHome,
              subFamily: t.subFamily,
              subWork: t.subWork,
              subSocial: t.subSocial,
              subCloseFriends: t.subCloseFriends,
              subConnect: t.subConnect,
              subSafety: t.subSafety,
              subAutonomy: t.subAutonomy,
              subCompete: t.subCompete,
              subPurposeMeaning: t.subPurposeMeaning,
              subSelfWorth: t.subSelfWorth,
              freeAnswer: t.freeAnswer,
              message: t.message,
              uploadFile: t.uploadFile,
              uploadLink: t.uploadLink,
              connectRouter: t.connectRouter,
              endChat: t.endChat,
              question: t.question,
              messageText: t.messageText,
              fileName: t.fileName,
              linkText: t.linkText,
              linkUrl: t.linkUrl,
              subject: t.subject,
              secondarySubject: t.secondarySubject,
              addStep: t.addStep,
              branchQuestion: t.branchQuestion,
              answers: t.answers,
              answerPlaceholder: t.answerPlaceholder,
              addAnswer: t.addAnswer,
              createBranch: t.createBranch,
              minTwoAnswers: t.minTwoAnswers,
              step: t.step,
              branching: t.branching,
              goBackToPrevious: t.goBackToPrevious,
              currentBranch: t.currentBranch,
              noStepsYet: t.noStepsYet,
              writeYourQuestion: t.writeYourQuestion,
              writeYourMessage: t.writeYourMessage,
              uploadImageVideoFile: t.uploadImageVideoFile,
              chooseFile: t.chooseFile,
              noFileChosen: t.noFileChosen,
              addLink: t.addLink,
              selectSubject: t.selectSubject,
              selectSecondarySubject: t.selectSecondarySubject,
              saveAndContinue: t.saveAndContinue,
              subjectAnxiety: t.subjectAnxiety,
              subjectDepression: t.subjectDepression,
              subjectStressManagement: t.subjectStressManagement,
              subjectGriefLoss: t.subjectGriefLoss,
              subjectTrauma: t.subjectTrauma,
              subjectRelationships: t.subjectRelationships,
              subjectSelfEsteem: t.subjectSelfEsteem,
              subjectSleepIssues: t.subjectSleepIssues,
              secondaryAssessment: t.secondaryAssessment,
              secondaryCopingStrategies: t.secondaryCopingStrategies,
              secondaryReferral: t.secondaryReferral,
              secondaryFollowUp: t.secondaryFollowUp,
              secondaryCrisisIntervention: t.secondaryCrisisIntervention,
              secondaryPsychoeducation: t.secondaryPsychoeducation,
              writeQuestion: t.writeQuestion,
              writeAnswer: t.writeAnswer,
              removeAnswer: t.removeAnswer,
              chatRouterPresentation: t.chatRouterPresentation,
              // Speech Input
              startRecording: t.startRecording,
              stopRecording: t.stopRecording,
              send: t.send,
              cancel: t.cancel,
              listening: t.listening,
              speechNotSupported: t.speechNotSupported,
            }}
            items={chatItems}
            branchPath={branchPath}
            onAddStep={handleAddStep}
            onAddBranch={handleAddBranch}
            onSelectBranch={handleSelectBranch}
            onGoBack={handleGoBack}
          />
        ) : (
          <div className="flex flex-col items-center gap-4 py-16">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10">
              <Users className="h-8 w-8 text-primary" />
            </div>
            <h2 className="text-xl font-semibold text-foreground">{t.pageTitle}</h2>
            <p className="text-muted-foreground">{t.pageSubtitle}</p>
          </div>
        )}
      </main>
    </div>
  )
}
