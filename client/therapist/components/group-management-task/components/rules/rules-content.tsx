"use client";

import { useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Plus, Save, X, Pencil, Trash2, ChevronDown } from "lucide-react";
import { SpeechInput } from "@/components/ui/speech-input";

interface RuleLine {
  id: string;
  keyword: string;
  emotion: string;
  aiDirection: string;
}

interface RulesTranslations {
  rulesKeyword: string;
  rulesKeywordPlaceholder: string;
  rulesEmotion: string;
  rulesEmotionPlaceholder: string;
  rulesAiDirection: string;
  rulesAiDirectionPlaceholder: string;
  rulesCancel: string;
  rulesSaveLine: string;
  rulesNotSet: string;
  rulesEdit: string;
  rulesAddNewLine: string;
  rulesTab: string;
  // Speech Input translations
  startRecording: string;
  stopRecording: string;
  send: string;
  cancel: string;
  listening: string;
  speechNotSupported: string;
}

interface LineEditorProps {
  line?: RuleLine;
  onSave: (line: Omit<RuleLine, "id">) => void;
  onCancel: () => void;
  t: RulesTranslations;
  locale: string;
}

function LineEditor({ line, onSave, onCancel, t, locale }: LineEditorProps) {
  const [keyword, setKeyword] = useState(line?.keyword ?? "");
  const [emotion, setEmotion] = useState(line?.emotion ?? "");
  const [aiDirection, setAiDirection] = useState(line?.aiDirection ?? "");

  const handleSave = () => {
    if (!keyword.trim()) return;
    onSave({
      keyword: keyword.trim(),
      emotion: emotion.trim(),
      aiDirection: aiDirection.trim(),
    });
  };

  return (
    <div className="rounded-lg border border-primary/20 bg-card p-4 flex flex-col gap-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between">
            <label className="text-xs font-medium text-muted-foreground">
              {t.rulesKeyword}
            </label>
            <SpeechInput
              currentValue={keyword}
              onTranscript={setKeyword}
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
            placeholder={t.rulesKeywordPlaceholder}
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            className="bg-background"
            autoFocus
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between">
            <label className="text-xs font-medium text-muted-foreground">
              {t.rulesEmotion}
            </label>
            <SpeechInput
              currentValue={emotion}
              onTranscript={setEmotion}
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
            placeholder={t.rulesEmotionPlaceholder}
            value={emotion}
            onChange={(e) => setEmotion(e.target.value)}
            className="bg-background"
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between">
            <label className="text-xs font-medium text-muted-foreground">
              {t.rulesAiDirection}
            </label>
            <SpeechInput
              currentValue={aiDirection}
              onTranscript={setAiDirection}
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
            placeholder={t.rulesAiDirectionPlaceholder}
            value={aiDirection}
            onChange={(e) => setAiDirection(e.target.value)}
            rows={1}
            className="bg-background min-h-[38px] resize-y"
          />
        </div>
      </div>
      <div className="flex items-center justify-end gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={onCancel}
          className="gap-1.5"
        >
          <X className="h-3.5 w-3.5" />
          {t.rulesCancel}
        </Button>
        <Button
          size="sm"
          onClick={handleSave}
          disabled={!keyword.trim()}
          className="gap-1.5"
        >
          <Save className="h-3.5 w-3.5" />
          {t.rulesSaveLine}
        </Button>
      </div>
    </div>
  );
}

interface RulesContentProps {
  translations: RulesTranslations;
  locale?: string;
}

export function RulesContent({ translations: t, locale = "en" }: RulesContentProps) {
  const [lines, setLines] = useState<RuleLine[]>([]);
  const [isAdding, setIsAdding] = useState(false);
  const [editingLineId, setEditingLineId] = useState<string | null>(null);

  const handleAddLine = (lineData: Omit<RuleLine, "id">) => {
    setLines((prev) => [
      ...prev,
      { ...lineData, id: crypto.randomUUID() },
    ]);
    setIsAdding(false);
  };

  const handleEditLine = (lineId: string, lineData: Omit<RuleLine, "id">) => {
    setLines((prev) =>
      prev.map((l) => (l.id === lineId ? { ...l, ...lineData } : l))
    );
    setEditingLineId(null);
  };

  const handleDeleteLine = (lineId: string) => {
    setLines((prev) => prev.filter((l) => l.id !== lineId));
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      {/* Column header row */}
      <div className="hidden md:grid grid-cols-3 gap-3 px-4 py-3 mb-2 rounded-lg bg-secondary/60 border border-border">
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          {t.rulesKeyword}
        </span>
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          {t.rulesEmotion}
        </span>
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          {t.rulesAiDirection}
        </span>
      </div>

      {/* Rules list as accordion */}
      <Accordion type="single" collapsible className="w-full flex flex-col gap-1.5">
        {lines.map((line) =>
          editingLineId === line.id ? (
<LineEditor
  key={line.id}
  line={line}
  onSave={(data) => handleEditLine(line.id, data)}
  onCancel={() => setEditingLineId(null)}
  t={t}
  locale={locale}
/>
          ) : (
            <AccordionItem
              key={line.id}
              value={line.id}
              className="border border-border rounded-lg overflow-hidden bg-background data-[state=open]:bg-card"
            >
              <AccordionTrigger className="hover:no-underline px-4 py-3 [&>svg]:hidden">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-2 md:gap-3 w-full text-start">
                  <div className="flex flex-col gap-0.5">
                    <span className="text-[11px] font-medium text-muted-foreground uppercase tracking-wider md:hidden">
                      {t.rulesKeyword}
                    </span>
                    <span className="text-sm font-medium text-foreground truncate">
                      {line.keyword}
                    </span>
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <span className="text-[11px] font-medium text-muted-foreground uppercase tracking-wider md:hidden">
                      {t.rulesEmotion}
                    </span>
                    <span className="text-sm text-foreground truncate">
                      {line.emotion || (
                        <span className="text-muted-foreground italic">
                          {t.rulesNotSet}
                        </span>
                      )}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex flex-col gap-0.5 flex-1 min-w-0">
                      <span className="text-[11px] font-medium text-muted-foreground uppercase tracking-wider md:hidden">
                        {t.rulesAiDirection}
                      </span>
                      <span className="text-sm text-foreground truncate">
                        {line.aiDirection || (
                          <span className="text-muted-foreground italic">
                            {t.rulesNotSet}
                          </span>
                        )}
                      </span>
                    </div>
                    <ChevronDown className="h-4 w-4 text-muted-foreground shrink-0 transition-transform duration-200" />
                  </div>
                </div>
              </AccordionTrigger>
              <AccordionContent className="px-4 pb-3 pt-0">
                <div className="flex flex-col gap-3">
                  {/* Full AI direction text when expanded */}
                  {line.aiDirection && (
                    <div className="rounded-md bg-secondary/50 p-3">
                      <p className="text-sm text-foreground whitespace-pre-wrap">
                        {line.aiDirection}
                      </p>
                    </div>
                  )}
                  {/* Action buttons */}
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        setEditingLineId(line.id);
                      }}
                      className="gap-1.5"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                      {t.rulesEdit}
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDeleteLine(line.id);
                      }}
                      className="gap-1.5 text-destructive hover:text-destructive"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>
          )
        )}
      </Accordion>

      {/* Add new line area */}
      <div className="mt-3">
        {isAdding ? (
<LineEditor
  onSave={handleAddLine}
  onCancel={() => setIsAdding(false)}
  t={t}
  locale={locale}
/>
        ) : (
          <button
            onClick={() => {
              setIsAdding(true);
              setEditingLineId(null);
            }}
            className="flex items-center gap-2 w-full rounded-lg border border-dashed border-border px-4 py-3 text-sm text-muted-foreground hover:text-foreground hover:border-primary/40 hover:bg-secondary/50 transition-colors"
          >
            <Plus className="h-4 w-4" />
            {t.rulesAddNewLine}
          </button>
        )}
      </div>

      {/* Empty state */}
      {lines.length === 0 && !isAdding && (
        <div className="text-center py-8 text-muted-foreground text-sm">
          {t.rulesAddNewLine}
        </div>
      )}
    </div>
  );
}
