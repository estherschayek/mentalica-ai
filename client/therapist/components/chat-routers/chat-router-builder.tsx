"use client"

import { useState } from "react"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { EditChatSteps } from "./edit-chat-steps"
import { CreateChatBranching } from "./create-chat-branching"
import { PresentChatSteps } from "./present-chat-steps"
import type { ChatStep, ChatBranch, ChatItem, BranchPathSegment } from "@/lib/chat-types"

interface ChatRouterBuilderProps {
  translations: {
    chatRoutersBuilder: string
    editChatSteps: string
    createChatBranching: string
    presentChatSteps: string
    selectStepType: string
    selectStepSubject: string
    mainContext: string
    subContext: string
    contextEmotionalState: string
    contextRelationships: string
    contextPersonalNeeds: string
    subAnxiety: string
    subDepression: string
    subLoneliness: string
    subAnger: string
    subIdentity: string
    subShameGuilty: string
    subConfusion: string
    subHome: string
    subFamily: string
    subWork: string
    subSocial: string
    subCloseFriends: string
    subConnect: string
    subSafety: string
    subAutonomy: string
    subCompete: string
    subPurposeMeaning: string
    subSelfWorth: string
    freeAnswer: string
    message: string
    uploadFile: string
    uploadLink: string
    connectRouter: string
    endChat: string
    question: string
    messageText: string
    fileName: string
    linkText: string
    linkUrl: string
    subject: string
    secondarySubject: string
    addStep: string
    branchQuestion: string
    answers: string
    answerPlaceholder: string
    addAnswer: string
    createBranch: string
    minTwoAnswers: string
    step: string
    branching: string
    goBackToPrevious: string
    currentBranch: string
    noStepsYet: string
    // New keys
    writeYourQuestion: string
    writeYourMessage: string
    uploadImageVideoFile: string
    chooseFile: string
    noFileChosen: string
    addLink: string
    selectSubject: string
    selectSecondarySubject: string
    saveAndContinue: string
    subjectAnxiety: string
    subjectDepression: string
    subjectStressManagement: string
    subjectGriefLoss: string
    subjectTrauma: string
    subjectRelationships: string
    subjectSelfEsteem: string
    subjectSleepIssues: string
    secondaryAssessment: string
    secondaryCopingStrategies: string
    secondaryReferral: string
    secondaryFollowUp: string
    secondaryCrisisIntervention: string
    secondaryPsychoeducation: string
    // Branching keys
    writeQuestion: string
    writeAnswer: string
    removeAnswer: string
    chatRouterPresentation: string
    // Speech Input keys
    startRecording: string
    stopRecording: string
    send: string
    cancel: string
    listening: string
    speechNotSupported: string
  }
  locale?: string
  items: ChatItem[]
  branchPath: BranchPathSegment[]
  onAddStep: (step: ChatStep) => void
  onAddBranch: (branch: ChatBranch) => void
  onSelectBranch: (branchId: string, answerId: string) => void
  onGoBack: () => void
}

export function ChatRouterBuilder({
  translations: t,
  locale = "en",
  items,
  branchPath,
  onAddStep,
  onAddBranch,
  onSelectBranch,
  onGoBack,
}: ChatRouterBuilderProps) {
  const [openSections, setOpenSections] = useState<string[]>(["edit-steps"])

  const editStepsTranslations = {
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
    // Speech Input
    startRecording: t.startRecording,
    stopRecording: t.stopRecording,
    send: t.send,
    cancel: t.cancel,
    listening: t.listening,
    speechNotSupported: t.speechNotSupported,
  }

  const branchingTranslations = {
    branchQuestion: t.branchQuestion,
    answers: t.answers,
    answerPlaceholder: t.answerPlaceholder,
    addAnswer: t.addAnswer,
    createBranch: t.createBranch,
    minTwoAnswers: t.minTwoAnswers,
    writeQuestion: t.writeQuestion,
    writeAnswer: t.writeAnswer,
    removeAnswer: t.removeAnswer,
    saveAndContinue: t.saveAndContinue,
    // Speech Input
    startRecording: t.startRecording,
    stopRecording: t.stopRecording,
    send: t.send,
    cancel: t.cancel,
    listening: t.listening,
    speechNotSupported: t.speechNotSupported,
  }

  const presentTranslations = {
    step: t.step,
    freeAnswer: t.freeAnswer,
    message: t.message,
    uploadFile: t.uploadFile,
    uploadLink: t.uploadLink,
    connectRouter: t.connectRouter,
    endChat: t.endChat,
    branching: t.branching,
    goBackToPrevious: t.goBackToPrevious,
    currentBranch: t.currentBranch,
    noStepsYet: t.noStepsYet,
  }

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
      {/* Left Column - Edit Chat Steps & Create Branching */}
      <div className="flex flex-col gap-4">
        <div className="overflow-hidden rounded-xl border border-border bg-card">
          <div className="border-b border-border bg-primary/5 px-5 py-4">
            <h2 className="text-base font-bold text-foreground">
              {t.chatRoutersBuilder}
            </h2>
          </div>
          <div className="p-4">
            <Accordion
              type="multiple"
              value={openSections}
              onValueChange={setOpenSections}
              className="w-full"
            >
              <AccordionItem value="edit-steps">
                <AccordionTrigger className="text-sm font-semibold text-foreground">
                  {t.editChatSteps}
                </AccordionTrigger>
                <AccordionContent>
                  <EditChatSteps translations={editStepsTranslations} locale={locale} onAddStep={onAddStep} />
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="branching">
                <AccordionTrigger className="text-sm font-semibold text-foreground">
                  {t.createChatBranching}
                </AccordionTrigger>
                <AccordionContent>
<CreateChatBranching
              translations={branchingTranslations}
              locale={locale}
              onAddBranch={onAddBranch}
            />
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="present-steps">
                <AccordionTrigger className="text-sm font-semibold text-foreground">
                  {t.presentChatSteps}
                </AccordionTrigger>
                <AccordionContent>
                  <PresentChatSteps
                    translations={presentTranslations}
                    items={items}
                    branchPath={branchPath}
                    onSelectBranch={onSelectBranch}
                    onGoBack={onGoBack}
                  />
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>
      </div>

      {/* Right Column - Chat Router Presentation */}
      <div className="overflow-hidden rounded-xl border border-border bg-card">
        <div className="border-b border-border bg-primary/5 px-5 py-4">
          <h2 className="text-base font-bold text-foreground">
            {t.chatRouterPresentation || "Chat Router Presentation"}
          </h2>
        </div>
        <div className="p-4">
          <PresentChatSteps
            translations={presentTranslations}
            items={items}
            branchPath={branchPath}
            onSelectBranch={onSelectBranch}
            onGoBack={onGoBack}
          />
        </div>
      </div>
    </div>
  )
}
