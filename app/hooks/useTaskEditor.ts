"use client";

import { useState, type FormEvent } from "react";
import { QuadrantId, Task } from "../types";
import { createTask, updateTask, deleteTask, insertReferenceNote } from "../services/Tasks";
import { getErrorMessage } from "../lib/utils";
import { useAttachment } from "./useAttachment";
import { useNoteImprover } from "./useNoteImprover";

interface UseTaskEditorProps {
  userId: string | null;
  tasks: Task[];
  setTasks: React.Dispatch<React.SetStateAction<Task[]>>;
  setTasksError: (error: string | null) => void;
  expandedTaskId: string | null;
  setExpandedTaskId: (id: string | null) => void;
}

export function useTaskEditor({
  userId,
  tasks,
  setTasks,
  setTasksError,
  expandedTaskId,
  setExpandedTaskId,
}: UseTaskEditorProps) {
  const [title, setTitle] = useState("");
  const [featured, setFeatured] = useState(false);
  const [dueDate, setDueDate] = useState<string | null>(null);
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [taskToDelete, setTaskToDelete] = useState<Task | null>(null);
  const [logoutUser, setLogoutUser] = useState(false);

  const attachment = useAttachment({ userId, editingTask, setEditingTask });
  const noteImprover = useNoteImprover({ editingTask, setEditingTask });

  const handleAddTask = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedTitle = title.trim();
    if (!trimmedTitle || !userId) return;

    const newTask: Omit<Task, "id"> = {
      title: trimmedTitle,
      featured,
      dueDate,
      note: "",
      completed: false,
      quadrant: (featured ? "action" : "inbox") as QuadrantId,
      attachmentUrl: null,
    };

    try {
      setTasksError(null);
      const created = await createTask(userId, newTask);
      setTasks((prev) => [created, ...prev]);
      setTitle("");
      setFeatured(false);
      setDueDate(null);
    } catch (error) {
      setTasksError(getErrorMessage(error));
    }
  };

  const handleToggleComplete = async (id: string) => {
    const task = tasks.find((t) => t.id === id);
    if (!task) return;
    const updated: Task = { ...task, completed: !task.completed };
    try {
      await updateTask(updated);
      setTasks((prev) => prev.map((t) => (t.id === id ? updated : t)));
    } catch (error) {
      console.error("Error toggling complete:", getErrorMessage(error));
    }
  };

  const handleToggleNote = (id: string) => {
    setExpandedTaskId(expandedTaskId === id ? null : id);
  };

  const handleLogoutUser = () => {
    setLogoutUser(true);
    setOpenMenuId(null);
  };

  const handleRequestDelete = (task: Task) => {
    setTaskToDelete(task);
    setOpenMenuId(null);
  };

  const handleConfirmDelete = async () => {
    if (!taskToDelete) return;
    try {
      await deleteTask(taskToDelete.id);
      setTasks((prev) => prev.filter((t) => t.id !== taskToDelete.id));
      if (expandedTaskId === taskToDelete.id) setExpandedTaskId(null);
      setTaskToDelete(null);
    } catch (error) {
      console.error("Error deleting task:", getErrorMessage(error));
    }
  };

  const handleOpenEdit = (task: Task) => {
    noteImprover.setOriginalNote(task.note ?? "");
    attachment.initAttachment(task);
    setEditingTask({ ...task });
    setOpenMenuId(null);
  };

  const handleCloseEdit = () => {
    setEditingTask(null);
    attachment.clearAttachment();
  };

  const handleSaveEdit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!editingTask || !editingTask.title.trim()) return;

    const nextQuadrant: QuadrantId = editingTask.featured ? "ACTION" : editingTask.quadrant;
    const attachmentUrl = await attachment.resolveAttachmentUrl(editingTask.attachmentUrl ?? null);

    const updatedTask: Task = {
      ...editingTask,
      title: editingTask.title.trim(),
      quadrant: nextQuadrant,
      attachmentUrl,
    };

    try {
      const saved = await updateTask(updatedTask);
      const final: Task = saved ?? updatedTask;
      setTasks((prev) => prev.map((t) => (t.id === final.id ? final : t)));
      handleCloseEdit();
    } catch (error) {
      console.error("Error saving task:", getErrorMessage(error));
    }
  };

  const handleMoveToNotes = async () => {
    if (!taskToDelete || !userId) return;
    const taskToMove = taskToDelete;
    const previousTasks = tasks;

    setTasks((prev) => prev.filter((t) => t.id !== taskToMove.id));
    setTaskToDelete(null);

    try {
      await insertReferenceNote({
        userId,
        title: taskToMove.title,
        content: taskToMove.note ?? "",
        category: "reference",
        featured: false,
      });
      await deleteTask(taskToMove.id);
      setTasksError(null);
    } catch (error) {
      setTasksError(getErrorMessage(error));
      setTasks(previousTasks);
    }
  };

  return {
    // capture form
    title,
    setTitle,
    featured,
    setFeatured,
    dueDate,
    setDueDate,
    handleAddTask,
    // menu
    openMenuId,
    setOpenMenuId,
    // edit
    editingTask,
    setEditingTask,
    handleOpenEdit,
    handleCloseEdit,
    handleSaveEdit,
    // delete
    taskToDelete,
    setTaskToDelete,
    handleRequestDelete,
    handleConfirmDelete,
    handleMoveToNotes,
    // task actions
    handleToggleComplete,
    handleToggleNote,
    // logout
    logoutUser,
    setLogoutUser,
    handleLogoutUser,
    // attachment
    ...attachment,
    // note improver
    ...noteImprover,
  };
}
