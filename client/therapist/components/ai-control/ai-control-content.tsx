"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Check, PenLine, ChevronDown, ChevronRight } from "lucide-react";

interface AiLine {
  id: string;
  chatContent: string;
  userSays: string;
  llmAnswer: string;
  status: "editing" | "confirmed" | "corrected";
}

interface AiControlTranslations {
  aiChatContent: string;
  aiUserSays: string;
  aiLlmAnswer: string;
  aiLlmAnswerPlaceholder: string;
  aiConfirm: string;
  aiConfirmed: string;
  aiCorrect: string;
  aiCorrected: string;
  aiNextLine: string;
  aiControl: string;
}

interface AiControlContentProps {
  translations: AiControlTranslations;
}

// Sample data simulating what comes from the database (a completed chat session)
const SAMPLE_DATA: Omit<AiLine, "id" | "status">[] = [
  {
    chatContent: "User just joined the session and sent a greeting message.",
    userSays: "Hi, I'm feeling really anxious today and I don't know what to do.",
    llmAnswer: "I hear you, and I'm glad you reached out. Let's take a moment together. Can you tell me what you notice in your body right now?",
  },
  {
    chatContent: "User is describing a recurring problem with sleep patterns.",
    userSays: "I haven't been able to sleep well for weeks. I keep waking up at 3am with racing thoughts.",
    llmAnswer: "That sounds really exhausting. Waking up with racing thoughts is very common with anxiety. Have you tried writing down your thoughts before bed to help quiet your mind?",
  },
  {
    chatContent: "User is expressing frustration about a relationship conflict.",
    userSays: "My partner and I had another fight. I feel like nothing I do is ever good enough.",
    llmAnswer: "It's painful when we feel our efforts aren't recognized. Let's explore what happened. What was the fight about, and how did it make you feel in the moment?",
  },
  {
    chatContent: "User mentions feeling overwhelmed at work and considering quitting.",
    userSays: "Work has been so stressful. My boss keeps piling on more tasks and I'm already behind on everything.",
    llmAnswer: "Feeling overwhelmed at work can spill into every area of life. Before making big decisions, let's look at what boundaries you could set. Have you talked to your boss about your workload?",
  },
  {
    chatContent: "User is reflecting on progress made over several sessions.",
    userSays: "I think the breathing exercises have been helping. I feel a bit more in control lately.",
    llmAnswer: "That's wonderful progress! Recognizing your own growth is important. What specific moments this week did you notice the breathing exercises making a difference?",
  },
];

function AutoResizeField({
  value,
  onChange,
  placeholder,
  readOnly,
}: {
  value: string;
  onChange?: (val: string) => void;
  placeholder?: string;
  readOnly: boolean;
}) {
  const ref = useRef<HTMLTextAreaElement>(null);

  const resize = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    el.style.height = "0px";
    el.style.height = Math.max(el.scrollHeight, 48) + "px";
  }, []);

  useEffect(() => {
    resize();
  }, [value, resize]);

  return (
    <textarea
      ref={ref}
      value={value}
      onChange={(e) => onChange?.(e.target.value)}
      placeholder={placeholder}
      readOnly={readOnly}
      rows={1}
      className={`w-full rounded-md border px-3 py-2 text-sm resize-none overflow-hidden transition-colors ${
        readOnly
          ? "bg-secondary/50 border-transparent text-foreground cursor-default"
          : "bg-background border-border text-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-1"
      }`}
    />
  );
}

function StatusBadge({
  status,
  t,
}: {
  status: AiLine["status"];
  t: AiControlTranslations;
}) {
  if (status === "confirmed") {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-accent/15 px-2.5 py-0.5 text-xs font-medium text-accent">
        <Check className="h-3 w-3" />
        {t.aiConfirmed}
      </span>
    );
  }
  if (status === "corrected") {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-chart-5/15 px-2.5 py-0.5 text-xs font-medium text-chart-5">
        <PenLine className="h-3 w-3" />
        {t.aiCorrected}
      </span>
    );
  }
  return null;
}

export function AiControlContent({ translations: t }: AiControlContentProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [lines, setLines] = useState<AiLine[]>(() => {
    const first = SAMPLE_DATA[0];
    return first
      ? [{ ...first, id: crypto.randomUUID(), status: "editing" as const }]
      : [];
  });
  const [openItem, setOpenItem] = useState<string | undefined>(
    lines[0]?.id
  );

  const updateLlmAnswer = (lineId: string, value: string) => {
    setLines((prev) =>
      prev.map((l) => (l.id === lineId ? { ...l, llmAnswer: value } : l))
    );
  };

  const handleConfirm = (lineId: string) => {
    setLines((prev) =>
      prev.map((l) =>
        l.id === lineId ? { ...l, status: "confirmed" as const } : l
      )
    );
  };

  const handleCorrect = (lineId: string) => {
    setLines((prev) =>
      prev.map((l) =>
        l.id === lineId ? { ...l, status: "corrected" as const } : l
      )
    );
  };

  const handleNextLine = () => {
    const nextIdx = currentIndex + 1;
    if (nextIdx < SAMPLE_DATA.length) {
      const nextData = SAMPLE_DATA[nextIdx];
      const newId = crypto.randomUUID();
      setLines((prev) => [
        ...prev,
        { ...nextData, id: newId, status: "editing" as const },
      ]);
      setCurrentIndex(nextIdx);
      setOpenItem(newId);
    }
  };

  const hasMoreLines = currentIndex + 1 < SAMPLE_DATA.length;

  return (
    <div className="w-full max-w-6xl mx-auto">
      {/* Page heading */}
      <h2 className="text-2xl font-bold text-foreground mb-6">{t.aiControl}</h2>

      {/* Column header row */}
      <div className="hidden md:grid grid-cols-3 gap-3 px-4 py-3 mb-2 rounded-lg bg-secondary/60 border border-border">
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          {t.aiChatContent}
        </span>
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          {t.aiUserSays}
        </span>
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground text-end">
          {t.aiLlmAnswer}
        </span>
      </div>

      {/* Lines list as accordion */}
      <Accordion
        type="single"
        collapsible
        value={openItem}
        onValueChange={setOpenItem}
        className="w-full flex flex-col gap-1.5"
      >
        {lines.map((line, index) => (
          <AccordionItem
            key={line.id}
            value={line.id}
            className="border border-border rounded-lg overflow-hidden bg-background data-[state=open]:bg-card"
          >
            <AccordionTrigger className="hover:no-underline px-4 py-3 [&>svg]:hidden">
              <div className="flex flex-col gap-2 w-full text-start">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-2 md:gap-3 w-full">
                  {/* Chat Content */}
                  <div className="flex flex-col gap-0.5">
                    <span className="text-[11px] font-medium text-muted-foreground uppercase tracking-wider md:hidden">
                      {t.aiChatContent}
                    </span>
                    <span className="text-sm font-medium text-foreground">
                      {`#${index + 1} — ${line.chatContent}`}
                    </span>
                  </div>
                  {/* User Says */}
                  <div className="flex flex-col gap-0.5">
                    <span className="text-[11px] font-medium text-muted-foreground uppercase tracking-wider md:hidden">
                      {t.aiUserSays}
                    </span>
                    <span className="text-sm text-foreground">
                      {line.userSays}
                    </span>
                  </div>
                  {/* AI LLM Answer */}
                  <div className="flex flex-col gap-0.5">
                    <span className="text-[11px] font-medium text-muted-foreground uppercase tracking-wider md:hidden">
                      {t.aiLlmAnswer}
                    </span>
                    <span className="text-sm text-foreground">
                      {line.llmAnswer || (
                        <span className="text-muted-foreground italic">
                          {t.aiLlmAnswerPlaceholder}
                        </span>
                      )}
                    </span>
                  </div>
                </div>
                {/* Status badge + chevron row */}
                <div className="flex items-center justify-end gap-2">
                  <StatusBadge status={line.status} t={t} />
                  <ChevronDown className="h-4 w-4 text-muted-foreground transition-transform duration-200" />
                </div>
              </div>
            </AccordionTrigger>
            <AccordionContent className="px-4 pb-4 pt-0">
              <div className="flex flex-col gap-3">
                {/* Editable LLM Answer field */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                    {t.aiLlmAnswer}
                  </label>
                  <AutoResizeField
                    value={line.llmAnswer}
                    onChange={(val) => updateLlmAnswer(line.id, val)}
                    placeholder={t.aiLlmAnswerPlaceholder}
                    readOnly={line.status === "confirmed" || index !== lines.length - 1}
                  />
                </div>
                {/* Action buttons: Confirm / Correct — only on the last (current) line */}
                {index === lines.length - 1 && (
                  <div className="flex items-center gap-2">
                    <Button
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleConfirm(line.id);
                      }}
                      disabled={line.status === "confirmed"}
                      className="gap-1.5"
                    >
                      <Check className="h-3.5 w-3.5" />
                      {t.aiConfirm}
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleCorrect(line.id);
                      }}
                      disabled={line.status !== "confirmed"}
                      className="gap-1.5"
                    >
                      <PenLine className="h-3.5 w-3.5" />
                      {t.aiCorrect}
                    </Button>
                  </div>
                )}
              </div>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>

      {/* Next Line button */}
      {hasMoreLines && (
        <div className="mt-3">
          <button
            onClick={handleNextLine}
            className="flex items-center gap-2 w-full rounded-lg border border-dashed border-border px-4 py-3 text-sm text-muted-foreground hover:text-foreground hover:border-primary/40 hover:bg-secondary/50 transition-colors"
          >
            <ChevronRight className="h-4 w-4" />
            {t.aiNextLine}
          </button>
        </div>
      )}
    </div>
  );
}
