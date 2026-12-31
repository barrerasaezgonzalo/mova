"use client";

import { useState } from "react";
import { useAuth } from "./useAuth";
import { useTaskStore } from "./useTaskStore";
import { useTaskEditor } from "./useTaskEditor";
import { useDragDrop } from "./useDragDrop";

export function useTasks() {
  const { user } = useAuth();
  const userId = user?.id ?? null;

  const [expandedTaskId, setExpandedTaskId] = useState<string | null>(null);
  const [view, setView] = useState<"board" | "calendar">("board");

  const store = useTaskStore();

  const editor = useTaskEditor({
    userId,
    tasks: store.tasks,
    setTasks: store.setTasks,
    setTasksError: store.setTasksError,
    expandedTaskId,
    setExpandedTaskId,
  });

  const dragDrop = useDragDrop({
    tasks: store.tasks,
    setTasks: store.setTasks,
    setTasksError: store.setTasksError,
  });

  return {
    // store
    tasks: store.tasks,
    setTasks: store.setTasks,
    tasksError: store.tasksError,
    search: store.search,
    setSearch: store.setSearch,
    filteredTasks: store.filteredTasks,
    // ui
    expandedTaskId,
    setExpandedTaskId,
    view,
    setView,
    // editor
    ...editor,
    // drag & drop
    ...dragDrop,
  };
}
