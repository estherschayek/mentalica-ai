"use client";

import { useState } from "react";
import { StickyNote, Pin, Plus, Trash2, Edit2, Save, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import type { GroupNote } from "@/lib/mock-data";

interface NotesScreenProps {
  notes: GroupNote[];
  translations: {
    notes: string;
    addNote: string;
    noNotes: string;
    pinned: string;
    save: string;
    cancel: string;
    edit: string;
    delete: string;
    newNotePlaceholder: string;
  };
  onAddNote: (content: string) => void;
  onDeleteNote: (noteId: string) => void;
  onTogglePin: (noteId: string) => void;
  onEditNote: (noteId: string, content: string) => void;
}

export function NotesScreen({
  notes,
  translations,
  onAddNote,
  onDeleteNote,
  onTogglePin,
  onEditNote,
}: NotesScreenProps) {
  const [isAdding, setIsAdding] = useState(false);
  const [newNote, setNewNote] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editContent, setEditContent] = useState("");

  const handleAddNote = () => {
    if (newNote.trim()) {
      onAddNote(newNote.trim());
      setNewNote("");
      setIsAdding(false);
    }
  };

  const handleEditNote = (noteId: string) => {
    if (editContent.trim()) {
      onEditNote(noteId, editContent.trim());
      setEditingId(null);
      setEditContent("");
    }
  };

  const startEditing = (note: GroupNote) => {
    setEditingId(note.id);
    setEditContent(note.content);
  };

  const pinnedNotes = notes.filter((n) => n.isPinned);
  const unpinnedNotes = notes.filter((n) => !n.isPinned);
  const sortedNotes = [...pinnedNotes, ...unpinnedNotes];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-foreground">
          {translations.notes} ({notes.length})
        </h3>
        <Button size="sm" onClick={() => setIsAdding(true)} disabled={isAdding}>
          <Plus className="h-4 w-4 mr-2" />
          {translations.addNote}
        </Button>
      </div>

      {isAdding && (
        <div className="bg-card border border-border rounded-lg p-4 space-y-3">
          <Textarea
            placeholder={translations.newNotePlaceholder}
            value={newNote}
            onChange={(e) => setNewNote(e.target.value)}
            rows={3}
          />
          <div className="flex justify-end gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setIsAdding(false);
                setNewNote("");
              }}
            >
              <X className="h-4 w-4 mr-2" />
              {translations.cancel}
            </Button>
            <Button size="sm" onClick={handleAddNote}>
              <Save className="h-4 w-4 mr-2" />
              {translations.save}
            </Button>
          </div>
        </div>
      )}

      {notes.length === 0 ? (
        <div className="text-center py-8 text-muted-foreground">
          <StickyNote className="h-12 w-12 mx-auto mb-3 opacity-50" />
          <p>{translations.noNotes}</p>
        </div>
      ) : (
        <div className="space-y-3">
          {sortedNotes.map((note) => (
            <div
              key={note.id}
              className={`bg-card border rounded-lg p-4 ${
                note.isPinned ? "border-primary/50" : "border-border"
              }`}
            >
              {editingId === note.id ? (
                <div className="space-y-3">
                  <Textarea
                    value={editContent}
                    onChange={(e) => setEditContent(e.target.value)}
                    rows={3}
                  />
                  <div className="flex justify-end gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setEditingId(null);
                        setEditContent("");
                      }}
                    >
                      <X className="h-4 w-4 mr-2" />
                      {translations.cancel}
                    </Button>
                    <Button size="sm" onClick={() => handleEditNote(note.id)}>
                      <Save className="h-4 w-4 mr-2" />
                      {translations.save}
                    </Button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1">
                      {note.isPinned && (
                        <div className="flex items-center gap-1 text-primary text-xs mb-2">
                          <Pin className="h-3 w-3" />
                          <span>{translations.pinned}</span>
                        </div>
                      )}
                      <p className="text-foreground">{note.content}</p>
                      <div className="flex items-center gap-2 mt-2 text-xs text-muted-foreground">
                        <span>{note.author}</span>
                        <span>•</span>
                        <span>{note.timestamp}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-1">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8"
                        onClick={() => onTogglePin(note.id)}
                      >
                        <Pin
                          className={`h-4 w-4 ${
                            note.isPinned ? "text-primary fill-primary" : ""
                          }`}
                        />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8"
                        onClick={() => startEditing(note)}
                      >
                        <Edit2 className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-destructive"
                        onClick={() => onDeleteNote(note.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
