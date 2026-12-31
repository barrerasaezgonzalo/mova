"use client";

import { useEffect, useState } from "react";
import { Task } from "../types";
import { useAuth } from "./useAuth";
import { getTasks } from "../services/Tasks";
import { getErrorMessage } from "../lib/utils";

export function useTaskStore() {
  const { user } = useAuth();
  const userId = user?.id ?? null;

  const [tasks, setTasks] = useState<Task[]>([]);
  const [tasksError, setTasksError] = useState<string | null>(null);
  const [search, setSearch] = useState("");

  useEffect(() => {
    let active = true;

    const load = async () => {
      if (!userId) {
        setTasks([]);
        return;
      }
      try {
        setTasksError(null);
        const data = await getTasks();
        if (active) setTasks(data);
      } catch (error) {
        if (active) setTasksError(getErrorMessage(error));
      }
    };

    load();
    return () => { active = false; };
  }, [userId]);

  const filteredTasks = tasks.filter((task) =>
    task.title.toLowerCase().includes(search.toLowerCase()),
  );

  return { tasks, setTasks, tasksError, setTasksError, search, setSearch, filteredTasks };
}
