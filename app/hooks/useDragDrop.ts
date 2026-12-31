"use client";

import { useState, type DragEvent } from "react";
import { QuadrantId, Task } from "../types";
import { updateTask } from "../services/Tasks";
import { getErrorMessage } from "../lib/utils";

interface UseDragDropProps {
  tasks: Task[];
  setTasks: React.Dispatch<React.SetStateAction<Task[]>>;
  setTasksError: (error: string | null) => void;
}

export function useDragDrop({ tasks, setTasks, setTasksError }: UseDragDropProps) {
  const [draggedTaskId, setDraggedTaskId] = useState<string | null>(null);
  const [dragOverQuadrant, setDragOverQuadrant] = useState<QuadrantId | null>(null);

  const handleDragStart = (e: DragEvent<HTMLLIElement>, taskId: string) => {
    setDraggedTaskId(taskId);
    e.dataTransfer.setData("text/plain", taskId);
    e.dataTransfer.effectAllowed = "move";
  };

  const handleDragOver = (e: DragEvent<HTMLDivElement>, quadrantId: QuadrantId) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
    if (dragOverQuadrant !== quadrantId) setDragOverQuadrant(quadrantId);
  };

  const handleDragLeave = () => {
    setDragOverQuadrant(null);
  };

  const handleDrop = async (e: DragEvent<HTMLDivElement>, targetQuadrant: QuadrantId) => {
    e.preventDefault();
    const taskId = e.dataTransfer.getData("text/plain") || draggedTaskId;
    if (!taskId) return;

    const previousTasks = tasks;
    const task = tasks.find((t) => t.id === taskId);

    setDraggedTaskId(null);
    setDragOverQuadrant(null);

    if (!task || task.quadrant === targetQuadrant) return;

    const updatedTask: Task = { ...task, quadrant: targetQuadrant };
    setTasks((prev) => prev.map((t) => (t.id === taskId ? updatedTask : t)));

    try {
      await updateTask(updatedTask);
      setTasksError(null);
    } catch (error) {
      setTasksError(getErrorMessage(error));
      setTasks(previousTasks);
    }
  };

  return {
    draggedTaskId,
    setDraggedTaskId,
    dragOverQuadrant,
    setDragOverQuadrant,
    handleDragStart,
    handleDragOver,
    handleDragLeave,
    handleDrop,
  };
}
