"use client";

import { useState } from "react";
import { Task } from "../types";

interface UseNoteImproverProps {
  editingTask: Task | null;
  setEditingTask: (task: Task | null) => void;
}

export function useNoteImprover({ editingTask, setEditingTask }: UseNoteImproverProps) {
  const [originalNote, setOriginalNote] = useState<string>("");
  const [isImprovingNote, setIsImprovingNote] = useState(false);

  const handleImproveNote = async () => {
    if (!editingTask || isImprovingNote) return;
    const sourceNote = editingTask.note?.trim() ? editingTask.note : editingTask.title;
    if (!sourceNote.trim()) return;

    setIsImprovingNote(true);
    try {
      const response = await fetch("/api/improve-note", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: editingTask.title,
          dueDate: editingTask.dueDate,
          featured: editingTask.featured,
          note: sourceNote,
        }),
      });
      if (!response.ok) return;
      const data = (await response.json()) as { note?: string };
      if (typeof data.note === "string" && data.note.trim()) {
        setEditingTask({ ...editingTask, note: data.note.trim() });
      }
    } finally {
      setIsImprovingNote(false);
    }
  };

  return { originalNote, setOriginalNote, isImprovingNote, handleImproveNote };
}
