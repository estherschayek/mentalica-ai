"use client"

import { useState } from "react"
import { Plus, Trash2 } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { SpeechInput } from "@/components/ui/speech-input"
import type { ChatBranch, BranchAnswer } from "@/lib/chat-types"

interface CreateChatBranchingProps {
  translations: {
    branchQuestion: string
    answers: string
    answerPlaceholder: string
    addAnswer: string
    createBranch: string
    minTwoAnswers: string
    writeQuestion: string
    writeAnswer: string
    removeAnswer: string
    saveAndContinue: string
    // Speech Input translations
    startRecording: string
    stopRecording: string
    send: string
    cancel: string
    listening: string
    speechNotSupported: string
  }
  locale?: string
  onAddBranch: (branch: ChatBranch) => void
}

export function CreateChatBranching({ translations: t, locale = "en", onAddBranch }: CreateChatBranchingProps) {
  const [question, setQuestion] = useState("")
  const [answers, setAnswers] = useState<BranchAnswer[]>([
    { id: crypto.randomUUID(), text: "", children: [] },
    { id: crypto.randomUUID(), text: "", children: [] },
  ])

  function addAnswer() {
    setAnswers((prev) => [...prev, { id: crypto.randomUUID(), text: "", children: [] }])
  }

  function removeAnswer(id: string) {
    if (answers.length <= 2) return
    setAnswers((prev) => prev.filter((a) => a.id !== id))
  }

  function updateAnswer(id: string, text: string) {
    setAnswers((prev) =>
      prev.map((a) => (a.id === id ? { ...a, text } : a))
    )
  }

  function handleSave() {
    if (!question.trim()) return
    if (answers.filter((a) => a.text.trim()).length < 2) return

    onAddBranch({
      id: crypto.randomUUID(),
      question,
      answers: answers
        .filter((a) => a.text.trim())
        .map((a) => ({ ...a, children: [] })),
    })
    setQuestion("")
    setAnswers([
      { id: crypto.randomUUID(), text: "", children: [] },
      { id: crypto.randomUUID(), text: "", children: [] },
    ])
  }

  return (
    <div className="space-y-4">
      <div>
        <div className="flex items-center justify-between">
          <Label className="text-xs font-medium text-muted-foreground">
            {t.branchQuestion}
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
        <Input
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder={t.writeQuestion}
          className="mt-1.5 bg-card"
        />
      </div>

      <div className="space-y-2">
        <Label className="text-xs font-medium text-muted-foreground">
          {t.answers}
        </Label>
        {answers.map((answer, index) => (
          <div key={answer.id} className="flex items-center gap-2">
            <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-accent text-xs font-bold text-accent-foreground">
              {index + 1}
            </span>
            <Input
              value={answer.text}
              onChange={(e) => updateAnswer(answer.id, e.target.value)}
              placeholder={t.writeAnswer}
              className="flex-1 bg-card"
            />
            <SpeechInput
              currentValue={answer.text}
              onTranscript={(text) => updateAnswer(answer.id, text)}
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
            {answers.length > 2 && (
              <Button
                variant="ghost"
                size="icon"
                onClick={() => removeAnswer(answer.id)}
                className="size-8 text-destructive hover:bg-destructive/10 hover:text-destructive"
              >
                <Trash2 className="size-4" />
                <span className="sr-only">{t.removeAnswer}</span>
              </Button>
            )}
          </div>
        ))}
      </div>

      <Button
        variant="outline"
        size="sm"
        onClick={addAnswer}
        className="w-full gap-1.5"
      >
        <Plus className="size-4" />
        {t.addAnswer}
      </Button>

      <Button onClick={handleSave} className="w-full font-bold">
        {t.saveAndContinue}
      </Button>
    </div>
  )
}
