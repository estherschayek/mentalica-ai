"use client"

import {
  MessageSquare,
  HelpCircle,
  Upload,
  Link2,
  Router,
  XCircle,
  GitBranch,
  ArrowDown,
  ArrowLeft,
  Bot,
  User,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import type { ChatItem, BranchPathSegment, StepType } from "@/lib/chat-types"
import { getItemsAtPath } from "@/lib/chat-types"

const STEP_ICONS: Record<StepType, typeof MessageSquare> = {
  free_answer: HelpCircle,
  message: MessageSquare,
  upload_file: Upload,
  upload_link: Link2,
  connect_router: Router,
  end_chat: XCircle,
}

function getStepContent(item: ChatItem & { kind: "step" }): string {
  const d = item.step.data
  return (
    d.question ||
    d.message ||
    d.fileName ||
    (d.linkText ? `${d.linkText} (${d.linkUrl || ""})` : "") ||
    (d.subject
      ? `${d.subject}${d.secondarySubject ? ` / ${d.secondarySubject}` : ""}`
      : "") ||
    ""
  )
}

interface PresentChatStepsProps {
  translations: {
    step: string
    freeAnswer: string
    message: string
    uploadFile: string
    uploadLink: string
    connectRouter: string
    endChat: string
    branching: string
    goBackToPrevious: string
    currentBranch: string
    noStepsYet: string
  }
  items: ChatItem[]
  branchPath: BranchPathSegment[]
  onSelectBranch: (branchId: string, answerId: string) => void
  onGoBack: () => void
}

const STEP_LABEL_KEYS: Record<StepType, string> = {
  free_answer: "freeAnswer",
  message: "message",
  upload_file: "uploadFile",
  upload_link: "uploadLink",
  connect_router: "connectRouter",
  end_chat: "endChat",
}

export function PresentChatSteps({
  translations: t,
  items,
  branchPath,
  onSelectBranch,
  onGoBack,
}: PresentChatStepsProps) {
  const visibleItems = getItemsAtPath(items, branchPath)

  const getLabelForType = (type: StepType): string => {
    const key = STEP_LABEL_KEYS[type] as keyof typeof t
    return t[key] || type
  }

  return (
    <div className="space-y-4">
      {branchPath.length > 0 && (
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={onGoBack}
            className="gap-1.5 text-xs"
          >
            <ArrowLeft className="size-3.5" />
            {t.goBackToPrevious}
          </Button>
          <span className="rounded-full bg-accent/20 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-accent">
            {t.currentBranch} ({branchPath.length})
          </span>
        </div>
      )}

      {visibleItems.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-12">
          <div className="flex size-16 items-center justify-center rounded-full bg-muted">
            <Bot className="size-8 text-muted-foreground" />
          </div>
          <p className="mt-4 text-sm text-muted-foreground">
            {t.noStepsYet}
          </p>
        </div>
      ) : (
        <ScrollArea className="max-h-[400px]">
          <div className="space-y-0 pe-4">
            {visibleItems.map((item, index) => (
              <div key={item.kind === "step" ? item.step.id : item.branch.id}>
                {index > 0 && (
                  <div className="flex justify-center py-1">
                    <ArrowDown className="size-4 text-muted-foreground/50" />
                  </div>
                )}
                {item.kind === "step" ? (
                  <StepBubble item={item} t={t} index={index} getLabelForType={getLabelForType} />
                ) : (
                  <BranchNode item={item} t={t} onSelectBranch={onSelectBranch} />
                )}
              </div>
            ))}
          </div>
        </ScrollArea>
      )}
    </div>
  )
}

function StepBubble({
  item,
  t,
  index,
  getLabelForType,
}: {
  item: ChatItem & { kind: "step" }
  t: PresentChatStepsProps["translations"]
  index: number
  getLabelForType: (type: StepType) => string
}) {
  const Icon = STEP_ICONS[item.step.type]
  const content = getStepContent(item)
  const isBotMessage =
    item.step.type === "message" || item.step.type === "end_chat"
  const isUserAction =
    item.step.type === "free_answer" || item.step.type === "upload_file"

  return (
    <div
      className={`flex gap-3 ${isUserAction ? "flex-row-reverse" : "flex-row"}`}
    >
      <div
        className={`flex size-8 shrink-0 items-center justify-center rounded-full ${
          isUserAction ? "bg-secondary" : "bg-primary/10"
        }`}
      >
        {isUserAction ? (
          <User className="size-4 text-secondary-foreground" />
        ) : (
          <Bot className="size-4 text-primary" />
        )}
      </div>
      <div
        className={`max-w-[80%] rounded-xl px-4 py-3 ${
          isUserAction
            ? "bg-secondary text-secondary-foreground"
            : "bg-primary/10 text-foreground"
        }`}
      >
        <div className="flex items-center gap-2">
          <Icon className="size-3.5 text-muted-foreground" />
          <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
            {t.step} {index + 1} - {getLabelForType(item.step.type)}
          </span>
        </div>
        {content && <p className="mt-1 text-sm leading-relaxed">{content}</p>}
      </div>
    </div>
  )
}

function BranchNode({
  item,
  t,
  onSelectBranch,
}: {
  item: ChatItem & { kind: "branch" }
  t: PresentChatStepsProps["translations"]
  onSelectBranch: (branchId: string, answerId: string) => void
}) {
  return (
    <div className="mx-auto max-w-[90%]">
      <div className="rounded-xl border-2 border-dashed border-accent/50 bg-accent/5 p-4">
        <div className="flex items-center gap-2">
          <GitBranch className="size-4 text-accent" />
          <span className="text-[10px] font-semibold uppercase tracking-wider text-accent">
            {t.branching}
          </span>
        </div>
        <p className="mt-2 text-sm font-medium text-foreground">
          {item.branch.question}
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {item.branch.answers.map((a, ai) => (
            <button
              key={a.id}
              type="button"
              onClick={() => onSelectBranch(item.branch.id, a.id)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-accent/30 bg-card px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-accent hover:bg-accent/10"
            >
              <span className="flex size-4 items-center justify-center rounded-full bg-accent text-[10px] font-bold text-accent-foreground">
                {ai + 1}
              </span>
              {a.text}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
