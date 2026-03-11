"use client"

import { useState } from "react"
import {
  Plus,
  MessageSquare,
  Search,
  MessageCircle,
  User,
  Calendar,
  Tag,
  ShieldCheck,
  Trash2,
  Eye,
  XCircle,
  Hash,
} from "lucide-react"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"

// ============================================
// TYPES
// ============================================
export interface ChatRouter {
  id: string
  title: string
  primaryIssue: string
  secondaryIssue: string
  gender: string
  ageGroup: string
  createdAt: Date
  status: "open" | "closed"
}

export interface ChatRouterAdminTranslations {
  chatRoutersAdmin: string
  craSubtitle: string
  craCreateNew: string
  craMyChats: string
  craSearchChats: string
  craPrimaryIssue: string
  craSecondaryIssue: string
  craGender: string
  craAgeGroup: string
  craCreateBtn: string
  craCancel: string
  craCancelTitle: string
  craCancelDesc: string
  craYes: string
  craNo: string
  craSearch: string
  craDelete: string
  craAnyContent: string
  craSelectPrimary: string
  craSelectSecondary: string
  craSelectGender: string
  craSelectAge: string
  craNoChats: string
  craNoChatsYet: string
  craNoChatsYetDesc: string
  craNoResults: string
  craNoResultsDesc: string
  craDeleteTitle: string
  craDeleteDesc: string
  craEnterSearch: string
  craMale: string
  craFemale: string
  craNonBinary: string
  craPreferNot: string
  craAge0_17: string
  craAge18_24: string
  craAge25_34: string
  craAge35_44: string
  craAge45_54: string
  craAge55_64: string
  craAge65Plus: string
  craTechSupport: string
  craBilling: string
  craAccountMgmt: string
  craGeneralInq: string
  craComplaints: string
  craPassReset: string
  craSoftwareInst: string
  craPaymentIssue: string
  craRefundReq: string
  craProfileUpdate: string
  craAccountClose: string
  craProductInfo: string
  craFeedback: string
  craServiceQuality: string
  craDeliveryIssue: string
  craChatId: string
  craOpen: string
  craClose: string
  craStatusOpen: string
  craStatusClosed: string
}

interface ChatRouterAdminContentProps {
  translations: ChatRouterAdminTranslations
  isRtl?: boolean
}

// ============================================
// CREATE CHAT ROUTER FORM
// ============================================
function CreateChatRouterForm({
  t,
  onCreateChat,
}: {
  t: ChatRouterAdminTranslations
  onCreateChat: (chat: ChatRouter) => void
}) {
  const [primaryIssue, setPrimaryIssue] = useState("")
  const [secondaryIssue, setSecondaryIssue] = useState("")
  const [gender, setGender] = useState("")
  const [ageGroup, setAgeGroup] = useState("")

  const primaryIssues = [
    { value: "technical_support", label: t.craTechSupport },
    { value: "billing", label: t.craBilling },
    { value: "account_management", label: t.craAccountMgmt },
    { value: "general_inquiry", label: t.craGeneralInq },
    { value: "complaints", label: t.craComplaints },
  ]

  const secondaryIssueMap: Record<string, { value: string; label: string }[]> = {
    technical_support: [
      { value: "password_reset", label: t.craPassReset },
      { value: "software_installation", label: t.craSoftwareInst },
    ],
    billing: [
      { value: "payment_issue", label: t.craPaymentIssue },
      { value: "refund_request", label: t.craRefundReq },
    ],
    account_management: [
      { value: "profile_update", label: t.craProfileUpdate },
      { value: "account_closure", label: t.craAccountClose },
    ],
    general_inquiry: [
      { value: "product_info", label: t.craProductInfo },
      { value: "feedback", label: t.craFeedback },
    ],
    complaints: [
      { value: "service_quality", label: t.craServiceQuality },
      { value: "delivery_issue", label: t.craDeliveryIssue },
    ],
  }

  const genders = [
    { value: "male", label: t.craMale },
    { value: "female", label: t.craFemale },
    { value: "non_binary", label: t.craNonBinary },
    { value: "prefer_not_to_say", label: t.craPreferNot },
  ]

  const ageGroups = [
    { value: "0-17", label: t.craAge0_17 },
    { value: "18-24", label: t.craAge18_24 },
    { value: "25-34", label: t.craAge25_34 },
    { value: "35-44", label: t.craAge35_44 },
    { value: "45-54", label: t.craAge45_54 },
    { value: "55-64", label: t.craAge55_64 },
    { value: "65+", label: t.craAge65Plus },
  ]

  const secondaryIssues = primaryIssue ? secondaryIssueMap[primaryIssue] ?? [] : []

  const handleCreate = () => {
    if (!primaryIssue || !secondaryIssue || !gender || !ageGroup) return

    const primaryLabel =
      primaryIssues.find((i) => i.value === primaryIssue)?.label ?? primaryIssue
    const secondaryLabel =
      secondaryIssues.find((i) => i.value === secondaryIssue)?.label ?? secondaryIssue
    const genderLabel = genders.find((g) => g.value === gender)?.label ?? gender
    const ageLabel = ageGroups.find((a) => a.value === ageGroup)?.label ?? ageGroup

    const newChat: ChatRouter = {
      id: crypto.randomUUID(),
      title: `${primaryLabel} - ${secondaryLabel}`,
      primaryIssue: primaryLabel,
      secondaryIssue: secondaryLabel,
      gender: genderLabel,
      ageGroup: ageLabel,
      createdAt: new Date(),
      status: "open",
    }

    onCreateChat(newChat)
    resetForm()
  }

  const resetForm = () => {
    setPrimaryIssue("")
    setSecondaryIssue("")
    setGender("")
    setAgeGroup("")
  }

  const isFormValid = primaryIssue && secondaryIssue && gender && ageGroup

  return (
    <div className="flex flex-col gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <Label htmlFor="primary-issue">{t.craPrimaryIssue}</Label>
          <Select
            value={primaryIssue}
            onValueChange={(value) => {
              setPrimaryIssue(value)
              setSecondaryIssue("")
            }}
          >
            <SelectTrigger id="primary-issue" className="w-full">
              <SelectValue placeholder={t.craSelectPrimary} />
            </SelectTrigger>
            <SelectContent>
              {primaryIssues.map((issue) => (
                <SelectItem key={issue.value} value={issue.value}>
                  {issue.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="secondary-issue">{t.craSecondaryIssue}</Label>
          <Select
            value={secondaryIssue}
            onValueChange={setSecondaryIssue}
            disabled={!primaryIssue}
          >
            <SelectTrigger id="secondary-issue" className="w-full">
              <SelectValue placeholder={t.craSelectSecondary} />
            </SelectTrigger>
            <SelectContent>
              {secondaryIssues.map((issue) => (
                <SelectItem key={issue.value} value={issue.value}>
                  {issue.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="gender">{t.craGender}</Label>
          <Select value={gender} onValueChange={setGender}>
            <SelectTrigger id="gender" className="w-full">
              <SelectValue placeholder={t.craSelectGender} />
            </SelectTrigger>
            <SelectContent>
              {genders.map((g) => (
                <SelectItem key={g.value} value={g.value}>
                  {g.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="age-group">{t.craAgeGroup}</Label>
          <Select value={ageGroup} onValueChange={setAgeGroup}>
            <SelectTrigger id="age-group" className="w-full">
              <SelectValue placeholder={t.craSelectAge} />
            </SelectTrigger>
            <SelectContent>
              {ageGroups.map((a) => (
                <SelectItem key={a.value} value={a.value}>
                  {a.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <Button onClick={handleCreate} disabled={!isFormValid}>
          {t.craCreateBtn}
        </Button>
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button variant="outline">{t.craCancel}</Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>{t.craCancelTitle}</AlertDialogTitle>
              <AlertDialogDescription>
                {t.craCancelDesc}
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>{t.craNo}</AlertDialogCancel>
              <AlertDialogAction onClick={resetForm}>{t.craYes}</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </div>
  )
}

// ============================================
// MY CHATS LIST
// ============================================
function MyChatsList({
  chats,
  t,
  onToggleStatus,
}: {
  chats: ChatRouter[]
  t: ChatRouterAdminTranslations
  onToggleStatus: (id: string) => void
}) {
  if (chats.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-2 py-12 text-center">
        <div className="flex size-12 items-center justify-center rounded-full bg-muted">
          <MessageCircle className="size-6 text-muted-foreground" />
        </div>
        <p className="text-sm font-medium text-foreground">{t.craNoChatsYet}</p>
        <p className="max-w-sm text-sm text-muted-foreground">
          {t.craNoChatsYetDesc}
        </p>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-3">
      {chats.map((chat) => (
        <div
          key={chat.id}
          className="rounded-lg border border-border bg-card p-4 transition-colors hover:bg-accent/50"
        >
          <div className="flex flex-col gap-4">
            {/* Header row with Chat ID, Status Badge, and Action Button */}
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Hash className="size-4 text-muted-foreground" />
                <span className="text-xs font-mono text-muted-foreground">
                  {chat.id.slice(0, 8)}...
                </span>
                <Badge 
                  variant={chat.status === "open" ? "default" : "secondary"}
                  className={chat.status === "open" 
                    ? "bg-status-stable text-white" 
                    : "bg-muted text-muted-foreground"
                  }
                >
                  {chat.status === "open" ? t.craStatusOpen : t.craStatusClosed}
                </Badge>
              </div>
              {chat.status === "closed" ? (
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => onToggleStatus(chat.id)}
                  className="h-7 text-status-stable border-status-stable hover:bg-status-stable/10"
                >
                  <Eye className="size-3.5 mr-1" />
                  {t.craOpen}
                </Button>
              ) : (
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => onToggleStatus(chat.id)}
                  className="h-7 text-status-critical border-status-critical hover:bg-status-critical/10"
                >
                  <XCircle className="size-3.5 mr-1" />
                  {t.craClose}
                </Button>
              )}
            </div>

            {/* Info Grid */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="flex flex-col gap-1">
                <span className="text-xs text-muted-foreground">{t.craPrimaryIssue}</span>
                <span className="flex items-center gap-1.5 text-sm font-medium">
                  <Tag className="size-3.5 text-primary" />
                  {chat.primaryIssue}
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-xs text-muted-foreground">{t.craSecondaryIssue}</span>
                <span className="flex items-center gap-1.5 text-sm font-medium">
                  <ShieldCheck className="size-3.5 text-primary" />
                  {chat.secondaryIssue}
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-xs text-muted-foreground">{t.craGender}</span>
                <span className="flex items-center gap-1.5 text-sm font-medium">
                  <User className="size-3.5 text-primary" />
                  {chat.gender}
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-xs text-muted-foreground">{t.craAgeGroup}</span>
                <span className="flex items-center gap-1.5 text-sm font-medium">
                  <Calendar className="size-3.5 text-primary" />
                  {chat.ageGroup}
                </span>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

// ============================================
// SEARCH CHATS
// ============================================
function SearchChatsForm({
  chats,
  t,
  onDeleteResults,
}: {
  chats: ChatRouter[]
  t: ChatRouterAdminTranslations
  onDeleteResults: (ids: string[]) => void
}) {
  const [anyContent, setAnyContent] = useState("")
  const [primaryIssue, setPrimaryIssue] = useState("")
  const [secondaryIssue, setSecondaryIssue] = useState("")
  const [gender, setGender] = useState("")
  const [ageGroup, setAgeGroup] = useState("")
  const [results, setResults] = useState<ChatRouter[] | null>(null)

  const primaryIssues = [
    { value: "technical_support", label: t.craTechSupport },
    { value: "billing", label: t.craBilling },
    { value: "account_management", label: t.craAccountMgmt },
    { value: "general_inquiry", label: t.craGeneralInq },
    { value: "complaints", label: t.craComplaints },
  ]

  const secondaryIssueMap: Record<string, { value: string; label: string }[]> = {
    technical_support: [
      { value: "password_reset", label: t.craPassReset },
      { value: "software_installation", label: t.craSoftwareInst },
    ],
    billing: [
      { value: "payment_issue", label: t.craPaymentIssue },
      { value: "refund_request", label: t.craRefundReq },
    ],
    account_management: [
      { value: "profile_update", label: t.craProfileUpdate },
      { value: "account_closure", label: t.craAccountClose },
    ],
    general_inquiry: [
      { value: "product_info", label: t.craProductInfo },
      { value: "feedback", label: t.craFeedback },
    ],
    complaints: [
      { value: "service_quality", label: t.craServiceQuality },
      { value: "delivery_issue", label: t.craDeliveryIssue },
    ],
  }

  const genders = [
    { value: "male", label: t.craMale },
    { value: "female", label: t.craFemale },
    { value: "non_binary", label: t.craNonBinary },
    { value: "prefer_not_to_say", label: t.craPreferNot },
  ]

  const ageGroups = [
    { value: "0-17", label: t.craAge0_17 },
    { value: "18-24", label: t.craAge18_24 },
    { value: "25-34", label: t.craAge25_34 },
    { value: "35-44", label: t.craAge35_44 },
    { value: "45-54", label: t.craAge45_54 },
    { value: "55-64", label: t.craAge55_64 },
    { value: "65+", label: t.craAge65Plus },
  ]

  const secondaryIssues = primaryIssue ? secondaryIssueMap[primaryIssue] ?? [] : []

  const handleSearch = () => {
    const filtered = chats.filter((chat) => {
      const contentMatch =
        !anyContent ||
        chat.title.toLowerCase().includes(anyContent.toLowerCase()) ||
        chat.primaryIssue.toLowerCase().includes(anyContent.toLowerCase()) ||
        chat.secondaryIssue.toLowerCase().includes(anyContent.toLowerCase())

      const primaryLabel =
        primaryIssues.find((i) => i.value === primaryIssue)?.label ?? ""
      const primaryMatch = !primaryIssue || chat.primaryIssue === primaryLabel

      const secondaryLabel =
        secondaryIssues.find((i) => i.value === secondaryIssue)?.label ?? ""
      const secondaryMatch =
        !secondaryIssue || chat.secondaryIssue === secondaryLabel

      const genderLabel = genders.find((g) => g.value === gender)?.label ?? ""
      const genderMatch = !gender || chat.gender === genderLabel

      const ageLabel = ageGroups.find((a) => a.value === ageGroup)?.label ?? ""
      const ageMatch = !ageGroup || chat.ageGroup === ageLabel

      return (
        contentMatch && primaryMatch && secondaryMatch && genderMatch && ageMatch
      )
    })

    setResults(filtered)
  }

  const handleDelete = () => {
    if (results) {
      onDeleteResults(results.map((r) => r.id))
      setResults(null)
    }
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2 sm:col-span-2">
          <Label htmlFor="search-content">{t.craAnyContent}</Label>
          <Input
            id="search-content"
            placeholder={t.craEnterSearch}
            value={anyContent}
            onChange={(e) => setAnyContent(e.target.value)}
          />
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="search-primary">{t.craPrimaryIssue}</Label>
          <Select
            value={primaryIssue}
            onValueChange={(value) => {
              setPrimaryIssue(value)
              setSecondaryIssue("")
            }}
          >
            <SelectTrigger id="search-primary" className="w-full">
              <SelectValue placeholder={t.craSelectPrimary} />
            </SelectTrigger>
            <SelectContent>
              {primaryIssues.map((issue) => (
                <SelectItem key={issue.value} value={issue.value}>
                  {issue.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="search-secondary">{t.craSecondaryIssue}</Label>
          <Select
            value={secondaryIssue}
            onValueChange={setSecondaryIssue}
            disabled={!primaryIssue}
          >
            <SelectTrigger id="search-secondary" className="w-full">
              <SelectValue placeholder={t.craSelectSecondary} />
            </SelectTrigger>
            <SelectContent>
              {secondaryIssues.map((issue) => (
                <SelectItem key={issue.value} value={issue.value}>
                  {issue.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="search-gender">{t.craGender}</Label>
          <Select value={gender} onValueChange={setGender}>
            <SelectTrigger id="search-gender" className="w-full">
              <SelectValue placeholder={t.craSelectGender} />
            </SelectTrigger>
            <SelectContent>
              {genders.map((g) => (
                <SelectItem key={g.value} value={g.value}>
                  {g.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="search-age">{t.craAgeGroup}</Label>
          <Select value={ageGroup} onValueChange={setAgeGroup}>
            <SelectTrigger id="search-age" className="w-full">
              <SelectValue placeholder={t.craSelectAge} />
            </SelectTrigger>
            <SelectContent>
              {ageGroups.map((a) => (
                <SelectItem key={a.value} value={a.value}>
                  {a.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <Button onClick={handleSearch}>
          <Search className="size-4" />
          {t.craSearch}
        </Button>
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button
              variant="destructive"
              disabled={!results || results.length === 0}
            >
              <Trash2 className="size-4" />
              {t.craDelete}
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>{t.craDeleteTitle}</AlertDialogTitle>
              <AlertDialogDescription>
                {t.craDeleteDesc}
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>{t.craNo}</AlertDialogCancel>
              <AlertDialogAction onClick={handleDelete}>{t.craYes}</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>

      {results !== null && (
        <div className="mt-2">
          {results.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-2 py-8 text-center">
              <div className="flex size-12 items-center justify-center rounded-full bg-muted">
                <MessageCircle className="size-6 text-muted-foreground" />
              </div>
              <p className="text-sm font-medium text-foreground">
                {t.craNoResults}
              </p>
              <p className="max-w-sm text-sm text-muted-foreground">
                {t.craNoResultsDesc}
              </p>
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              {results.map((chat) => (
                <div
                  key={chat.id}
                  className="rounded-lg border border-border bg-card p-4 transition-colors hover:bg-accent/50"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex flex-col gap-1">
                      <h3 className="text-sm font-semibold text-card-foreground">
                        {chat.title}
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        <Badge variant="outline" className="text-xs">
                          {chat.primaryIssue}
                        </Badge>
                        <Badge variant="outline" className="text-xs">
                          {chat.secondaryIssue}
                        </Badge>
                        <Badge variant="outline" className="text-xs">
                          {chat.gender}
                        </Badge>
                        <Badge variant="secondary" className="text-xs">
                          {chat.ageGroup}
                        </Badge>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}

// ============================================
// MAIN COMPONENT - ChatRouterAdminContent
// ============================================
// Sample mock data for demonstration
const initialMockChats: ChatRouter[] = [
  {
    id: "chat-001-abc-def",
    title: "Anxiety - Work Stress",
    primaryIssue: "Anxiety",
    secondaryIssue: "Work Stress",
    gender: "Female",
    ageGroup: "25-34",
    createdAt: new Date("2024-03-01"),
    status: "open",
  },
  {
    id: "chat-002-ghi-jkl",
    title: "Depression - Relationship Issues",
    primaryIssue: "Depression",
    secondaryIssue: "Relationship Issues",
    gender: "Male",
    ageGroup: "35-44",
    createdAt: new Date("2024-02-28"),
    status: "open",
  },
  {
    id: "chat-003-mno-pqr",
    title: "Stress - Financial Concerns",
    primaryIssue: "Stress",
    secondaryIssue: "Financial Concerns",
    gender: "Other",
    ageGroup: "18-24",
    createdAt: new Date("2024-02-25"),
    status: "closed",
  },
]

export function ChatRouterAdminContent({
  translations: t,
  isRtl = false,
}: ChatRouterAdminContentProps) {
  const [chats, setChats] = useState<ChatRouter[]>(initialMockChats)

  const handleCreateChat = (chat: ChatRouter) => {
    setChats((prev) => [chat, ...prev])
  }

  const handleDeleteResults = (ids: string[]) => {
    setChats((prev) => prev.filter((chat) => !ids.includes(chat.id)))
  }

  const handleToggleStatus = (id: string) => {
    setChats((prev) =>
      prev.map((chat) =>
        chat.id === id
          ? { ...chat, status: chat.status === "open" ? "closed" : "open" }
          : chat
      )
    )
  }

  return (
    <div
      className="flex flex-col bg-background font-sans"
      dir={isRtl ? "rtl" : "ltr"}
    >
      {/* Header */}
      <header className="border-b border-border bg-card mb-6">
        <div className="flex items-center gap-3 px-4 py-5">
          <div className="flex size-10 items-center justify-center rounded-lg bg-primary">
            <MessageSquare className="size-5 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
              {t.chatRoutersAdmin}
            </h1>
            <p className="hidden text-sm text-muted-foreground sm:block">
              {t.craSubtitle}
            </p>
          </div>
        </div>
      </header>

      <main className="w-full flex-1 px-4">
        <Accordion type="single" collapsible className="flex flex-col gap-4">
          <AccordionItem
            value="create"
            className="rounded-xl border border-border bg-card px-6 shadow-sm"
          >
            <AccordionTrigger className="py-5 text-base font-semibold text-card-foreground">
              <span className="flex items-center gap-2">
                <Plus className="size-5 text-primary" />
                {t.craCreateNew}
              </span>
            </AccordionTrigger>
            <AccordionContent className="pb-6">
              <CreateChatRouterForm t={t} onCreateChat={handleCreateChat} />
            </AccordionContent>
          </AccordionItem>

          <AccordionItem
            value="my-chats"
            className="rounded-xl border border-border bg-card px-6 shadow-sm"
          >
            <AccordionTrigger className="py-5 text-base font-semibold text-card-foreground">
              <span className="flex items-center gap-2">
                <MessageSquare className="size-5 text-primary" />
                {t.craMyChats}
                {chats.length > 0 && (
                  <span className="flex size-5 items-center justify-center rounded-full bg-primary text-xs text-primary-foreground">
                    {chats.length}
                  </span>
                )}
              </span>
            </AccordionTrigger>
            <AccordionContent className="pb-6">
              <MyChatsList chats={chats} t={t} onToggleStatus={handleToggleStatus} />
            </AccordionContent>
          </AccordionItem>

          <AccordionItem
            value="search"
            className="rounded-xl border border-border bg-card px-6 shadow-sm"
          >
            <AccordionTrigger className="py-5 text-base font-semibold text-card-foreground">
              <span className="flex items-center gap-2">
                <Search className="size-5 text-primary" />
                {t.craSearchChats}
              </span>
            </AccordionTrigger>
            <AccordionContent className="pb-6">
              <SearchChatsForm
                chats={chats}
                t={t}
                onDeleteResults={handleDeleteResults}
              />
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </main>
    </div>
  )
}
