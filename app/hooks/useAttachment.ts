"use client";

import { useState } from "react";
import { Task } from "../types";
import { uploadAttachment, deleteAttachment } from "../services/Tasks";
import { getErrorMessage } from "../lib/utils";

interface UseAttachmentProps {
  userId: string | null;
  editingTask: Task | null;
  setEditingTask: (task: Task | null) => void;
}

export function useAttachment({ userId, editingTask, setEditingTask }: UseAttachmentProps) {
  const [pendingAttachment, setPendingAttachment] = useState<File | null>(null);
  const [originalAttachmentUrl, setOriginalAttachmentUrl] = useState<string | null>(null);

  const initAttachment = (task: Task) => {
    setPendingAttachment(null);
    setOriginalAttachmentUrl(task.attachmentUrl ?? null);
  };

  const clearAttachment = () => {
    setPendingAttachment(null);
    setOriginalAttachmentUrl(null);
  };

  const handleRemoveAttachment = () => {
    if (!editingTask) return;
    setEditingTask({ ...editingTask, attachmentUrl: null });
  };

  // Resolves the final attachmentUrl: uploads new file or deletes removed one.
  // Returns the resolved URL to use when saving.
  const resolveAttachmentUrl = async (currentUrl: string | null): Promise<string | null> => {
    if (pendingAttachment && userId) {
      if (originalAttachmentUrl) {
        try {
          await deleteAttachment(originalAttachmentUrl);
        } catch (error) {
          console.error("Error deleting old attachment:", getErrorMessage(error));
        }
      }
      try {
        const taskId = editingTask?.id ?? "unknown";
        return await uploadAttachment(userId, taskId, pendingAttachment);
      } catch (error) {
        console.error("Error uploading attachment:", getErrorMessage(error));
        return currentUrl;
      }
    }

    if (originalAttachmentUrl && currentUrl === null) {
      try {
        await deleteAttachment(originalAttachmentUrl);
      } catch (error) {
        console.error("Error deleting attachment:", getErrorMessage(error));
      }
      return null;
    }

    return currentUrl;
  };

  return {
    pendingAttachment,
    setPendingAttachment,
    originalAttachmentUrl,
    initAttachment,
    clearAttachment,
    handleRemoveAttachment,
    resolveAttachmentUrl,
  };
}
