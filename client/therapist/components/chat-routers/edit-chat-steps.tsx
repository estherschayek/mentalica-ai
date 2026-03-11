"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  MessageSquare,
  HelpCircle,
  Upload,
  Link2,
  Router,
  XCircle,
  Plus,
} from "lucide-react"
import { SpeechInput } from "@/components/ui/speech-input"
import type { ChatStep, StepType } from "@/lib/chat-types"

const STEP_OPTIONS: { value: StepType; labelKey: string; icon: typeof MessageSquare }[] = [
  { value: "free_answer", labelKey: "freeAnswer", icon: HelpCircle },
  { value: "message", labelKey: "message", icon: MessageSquare },
  { value: "upload_file", labelKey: "uploadFile", icon: Upload },
  { value: "upload_link", labelKey: "uploadLink", icon: Link2 },
  { value: "connect_router", labelKey: "connectRouter", icon: Router },
  { value: "end_chat", labelKey: "endChat", icon: XCircle },
]

const SUBJECT_KEYS = [
  "subjectAnxiety",
  "subjectDepression",
  "subjectStressManagement",
  "subjectGriefLoss",
  "subjectTrauma",
  "subjectRelationships",
  "subjectSelfEsteem",
  "subjectSleepIssues",
] as const

const SECONDARY_SUBJECT_KEYS = [
  "secondaryAssessment",
  "secondaryCopingStrategies",
  "secondaryReferral",
  "secondaryFollowUp",
  "secondaryCrisisIntervention",
  "secondaryPsychoeducation",
] as const

interface EditChatStepsProps {
  translations: {
    selectStepType: string
    selectStepSubject: string
    mainContext: string
    subContext: string
    contextEmotionalState: string
    contextRelationships: string
    contextPersonalNeeds: string
    // Emotional State sub-contexts
    subAnxiety: string
    subDepression: string
    subLoneliness: string
    subAnger: string
    subIdentity: string
    subShameGuilty: string
    subConfusion: string
    // Relationships sub-contexts
    subHome: string
    subFamily: string
    subWork: string
    subSocial: string
    subCloseFriends: string
    // Personal Needs sub-contexts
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
    // Speech Input translations
    startRecording: string
    stopRecording: string
    send: string
    cancel: string
    listening: string
    speechNotSupported: string
  }
  locale?: string
  onAddStep: (step: ChatStep) => void
}

export function EditChatSteps({ translations: t, locale = "en", onAddStep }: EditChatStepsProps) {
  const [mainContext, setMainContext] = useState("")
  const [subContext, setSubContext] = useState("")
  const [stepSubject, setStepSubject] = useState("")
  const [selectedType, setSelectedType] = useState<StepType | "">("")
  const [question, setQuestion] = useState("")
  const [message, setMessage] = useState("")
  const [fileName, setFileName] = useState("")
  const [linkText, setLinkText] = useState("")
  const [linkUrl, setLinkUrl] = useState("")
  const [subject, setSubject] = useState("")
  const [secondarySubject, setSecondarySubject] = useState("")

  const handleSave = () => {
    if (!selectedType) return

    const data: Record<string, string> = {}

    switch (selectedType) {
      case "free_answer":
        data.question = question
        break
      case "message":
        data.message = message
        break
      case "upload_file":
        data.fileName = fileName
        break
      case "upload_link":
        data.linkText = linkText
        data.linkUrl = linkUrl
        break
      case "connect_router":
        data.subject = subject
        data.secondarySubject = secondarySubject
        break
      case "end_chat":
        break
    }

    onAddStep({
      id: crypto.randomUUID(),
      type: selectedType,
      data: { ...data, mainContext, subContext, stepSubject },
    })

    // Reset
    setMainContext("")
    setSubContext("")
    setStepSubject("")
    setSelectedType("")
    setQuestion("")
    setMessage("")
    setFileName("")
    setLinkText("")
    setLinkUrl("")
    setSubject("")
    setSecondarySubject("")
  }

  const labelMap: Record<string, string> = {
    freeAnswer: t.freeAnswer,
    message: t.message,
    uploadFile: t.uploadFile,
    uploadLink: t.uploadLink,
    connectRouter: t.connectRouter,
    endChat: t.endChat,
  }

  const subjectLabels: Record<string, string> = {
    subjectAnxiety: t.subjectAnxiety,
    subjectDepression: t.subjectDepression,
    subjectStressManagement: t.subjectStressManagement,
    subjectGriefLoss: t.subjectGriefLoss,
    subjectTrauma: t.subjectTrauma,
    subjectRelationships: t.subjectRelationships,
    subjectSelfEsteem: t.subjectSelfEsteem,
    subjectSleepIssues: t.subjectSleepIssues,
  }

  const secondarySubjectLabels: Record<string, string> = {
    secondaryAssessment: t.secondaryAssessment,
    secondaryCopingStrategies: t.secondaryCopingStrategies,
    secondaryReferral: t.secondaryReferral,
    secondaryFollowUp: t.secondaryFollowUp,
    secondaryCrisisIntervention: t.secondaryCrisisIntervention,
    secondaryPsychoeducation: t.secondaryPsychoeducation,
  }

  const mainContextOptions = [
    { value: "emotionalState", label: t.contextEmotionalState },
    { value: "relationships", label: t.contextRelationships },
    { value: "personalNeeds", label: t.contextPersonalNeeds },
  ]

  const subContextOptions: Record<string, { value: string; label: string }[]> = {
    emotionalState: [
      { value: "anxiety", label: t.subAnxiety },
      { value: "depression", label: t.subDepression },
      { value: "loneliness", label: t.subLoneliness },
      { value: "anger", label: t.subAnger },
      { value: "identity", label: t.subIdentity },
      { value: "shameGuilty", label: t.subShameGuilty },
      { value: "confusion", label: t.subConfusion },
    ],
    relationships: [
      { value: "home", label: t.subHome },
      { value: "family", label: t.subFamily },
      { value: "work", label: t.subWork },
      { value: "social", label: t.subSocial },
      { value: "closeFriends", label: t.subCloseFriends },
    ],
    personalNeeds: [
      { value: "connect", label: t.subConnect },
      { value: "safety", label: t.subSafety },
      { value: "autonomy", label: t.subAutonomy },
      { value: "compete", label: t.subCompete },
      { value: "purposeMeaning", label: t.subPurposeMeaning },
      { value: "selfWorth", label: t.subSelfWorth },
    ],
  }

  return (
    <div className="space-y-4">
      {/* Main Context - First dropdown */}
      <div className="space-y-2">
        <Label className="text-xs font-medium text-muted-foreground">
          {t.mainContext}
        </Label>
        <Select 
          value={mainContext} 
          onValueChange={(val) => {
            setMainContext(val)
            setSubContext("") // Reset sub-context when main changes
          }}
        >
          <SelectTrigger className="w-full bg-card">
            <SelectValue placeholder={t.mainContext} />
          </SelectTrigger>
          <SelectContent>
            {mainContextOptions.map((opt) => (
              <SelectItem key={opt.value} value={opt.value}>
                {opt.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Sub Context - Second dropdown, depends on Main Context */}
      <div className="space-y-2">
        <Label className="text-xs font-medium text-muted-foreground">
          {t.subContext}
        </Label>
        <Select 
          value={subContext} 
          onValueChange={setSubContext}
          disabled={!mainContext}
        >
          <SelectTrigger className="w-full bg-card">
            <SelectValue placeholder={t.subContext} />
          </SelectTrigger>
          <SelectContent>
            {mainContext && subContextOptions[mainContext]?.map((opt) => (
              <SelectItem key={opt.value} value={opt.value}>
                {opt.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Select Step Subject */}
      <div className="space-y-2">
        <Label className="text-xs font-medium text-muted-foreground">
          {t.selectStepSubject}
        </Label>
        <Select value={stepSubject} onValueChange={setStepSubject}>
          <SelectTrigger className="w-full bg-card">
            <SelectValue placeholder={t.selectStepSubject} />
          </SelectTrigger>
          <SelectContent>
            {SUBJECT_KEYS.map((key) => (
              <SelectItem key={key} value={key}>
                {subjectLabels[key]}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label className="text-xs font-medium text-muted-foreground">
          {t.selectStepType}
        </Label>
        <Select
          value={selectedType}
          onValueChange={(v) => setSelectedType(v as StepType)}
        >
          <SelectTrigger className="w-full bg-card">
            <SelectValue placeholder={t.selectStepType} />
          </SelectTrigger>
          <SelectContent>
            {STEP_OPTIONS.map((opt) => {
              const Icon = opt.icon
              return (
                <SelectItem key={opt.value} value={opt.value}>
                  <span className="flex items-center gap-2">
                    <Icon className="size-4" />
                    {labelMap[opt.labelKey]}
                  </span>
                </SelectItem>
              )
            })}
          </SelectContent>
        </Select>
      </div>

      {selectedType === "free_answer" && (
        <div className="space-y-3 rounded-lg border border-border bg-muted/30 p-4">
          <div className="flex items-center justify-between">
            <Label className="text-xs font-medium text-muted-foreground">
              {t.question}
            </Label>
            <SpeechInput
              currentValue={question}
              onTranscript={setQuestion}
              locale={locale}
              translations={{
                startRecording: t.startRecording,
                stopRecording: t.stopRecording,
                send: t.send,
                cancel: t.cancel,
                listening: t.listening,
                speechNotSupported: t.speechNotSupported,
              }}
            />
          </div>
          <Textarea
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder={t.writeYourQuestion}
            className="min-h-[80px] resize-none bg-card"
          />
        </div>
      )}

      {selectedType === "message" && (
        <div className="space-y-3 rounded-lg border border-border bg-muted/30 p-4">
          <div className="flex items-center justify-between">
            <Label className="text-xs font-medium text-muted-foreground">
              {t.message}
            </Label>
            <SpeechInput
              currentValue={message}
              onTranscript={setMessage}
              locale={locale}
              translations={{
                startRecording: t.startRecording,
                stopRecording: t.stopRecording,
                send: t.send,
                cancel: t.cancel,
                listening: t.listening,
                speechNotSupported: t.speechNotSupported,
              }}
            />
          </div>
          <Textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder={t.writeYourMessage}
            className="min-h-[80px] resize-none bg-card"
          />
        </div>
      )}

      {selectedType === "upload_file" && (
        <div className="space-y-3 rounded-lg border border-border bg-muted/30 p-4">
          <Label className="text-xs font-medium text-muted-foreground">
            {t.uploadImageVideoFile}
          </Label>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                const input = document.createElement("input")
                input.type = "file"
                input.accept = "image/*,video/*,.pdf,.doc,.docx"
                input.onchange = (e) => {
                  const file = (e.target as HTMLInputElement).files?.[0]
                  if (file) setFileName(file.name)
                }
                input.click()
              }}
            >
              {t.chooseFile}
            </Button>
            <span className="text-sm text-muted-foreground">
              {fileName || t.noFileChosen}
            </span>
          </div>
        </div>
      )}

      {selectedType === "upload_link" && (
        <div className="space-y-3 rounded-lg border border-border bg-muted/30 p-4">
          <div>
            <div className="flex items-center justify-between">
              <Label className="text-xs font-medium text-muted-foreground">
                {t.linkText}
              </Label>
              <SpeechInput
                currentValue={linkText}
                onTranscript={setLinkText}
                locale={locale}
                translations={{
                  startRecording: t.startRecording,
                  stopRecording: t.stopRecording,
                  send: t.send,
                  cancel: t.cancel,
                  listening: t.listening,
                  speechNotSupported: t.speechNotSupported,
                }}
              />
            </div>
            <Input
              value={linkText}
              onChange={(e) => setLinkText(e.target.value)}
              placeholder={t.linkText}
              className="mt-1.5 bg-card"
            />
          </div>
          <div>
            <Label className="text-xs font-medium text-muted-foreground">
              {t.addLink}
            </Label>
            <Input
              value={linkUrl}
              onChange={(e) => setLinkUrl(e.target.value)}
              placeholder="https://..."
              className="mt-1.5 bg-card"
            />
          </div>
        </div>
      )}

      {selectedType === "connect_router" && (
        <div className="space-y-3 rounded-lg border border-border bg-muted/30 p-4">
          <div>
            <Label className="text-xs font-medium text-muted-foreground">
              {t.subject}
            </Label>
            <Select value={subject} onValueChange={setSubject}>
              <SelectTrigger className="w-full bg-card">
                <SelectValue placeholder={t.selectSubject} />
              </SelectTrigger>
              <SelectContent>
                {SUBJECT_KEYS.map((key) => (
                  <SelectItem key={key} value={key}>
                    {subjectLabels[key]}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label className="text-xs font-medium text-muted-foreground">
              {t.secondarySubject}
            </Label>
            <Select value={secondarySubject} onValueChange={setSecondarySubject}>
              <SelectTrigger className="w-full bg-card">
                <SelectValue placeholder={t.selectSecondarySubject} />
              </SelectTrigger>
              <SelectContent>
                {SECONDARY_SUBJECT_KEYS.map((key) => (
                  <SelectItem key={key} value={key}>
                    {secondarySubjectLabels[key]}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      )}

      {selectedType === "end_chat" && (
        <div className="rounded-lg border border-destructive/30 bg-destructive/5 p-4">
          <p className="text-sm text-destructive">
            {t.endChat}
          </p>
        </div>
      )}

      {selectedType && (
        <Button onClick={handleSave} className="w-full font-bold">
          <Plus className="mr-2 size-4" />
          {t.saveAndContinue}
        </Button>
      )}
    </div>
  )
}
