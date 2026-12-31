"use client";

import { useTasksContext } from "@/app/providers/TasksProvider";
import { Task } from "@/app/types";
import { formatDate, getOverdueDays } from "@/app/lib/utils";
import { Circle, CircleCheck, SquarePen, Trash } from "lucide-react";

function groupLabel(dateStr: string): string {
  const [year, month, day] = dateStr.split("-").map(Number);
  const date = new Date(year, month - 1, day);
  return date.toLocaleDateString("es-CL", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function CalendarView() {
  const { tasks, handleToggleComplete, handleOpenEdit, handleRequestDelete } =
    useTasksContext();

  const tasksWithDueDate = tasks.filter(
    (t): t is Task & { dueDate: string } => t.dueDate !== null
  );

  const grouped = tasksWithDueDate.reduce<Record<string, Task[]>>(
    (acc, task) => {
      const key = task.dueDate;

      if (!acc[key]) acc[key] = [];
      acc[key].push(task);

      return acc;
    },
    {},
  );

  const sortedDates = Object.keys(grouped).sort();

  if (sortedDates.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-zinc-500">
        <p className="text-lg">No hay tareas con fecha límite.</p>
        <p className="text-sm mt-1">
          Asigna una fecha a tus tareas para verlas aquí.
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-8 rounded border border-white/20 bg-zinc-900 shadow-lg px-5 py-5">
      {sortedDates.map((date) => {
        const isPast = getOverdueDays(date) > 0;

        return (
          <div key={date} className="flex flex-col gap-3">
            <span
              className={`text-sm font-semibold capitalize tracking-wide ${isPast ? "text-rose-400" : "text-zinc-300"
                }`}
            >
              {groupLabel(date)}
            </span>

            <ul className="flex flex-col gap-2">
              {grouped[date].map((task) => (
                <li
                  key={task.id}
                  className="group relative flex cursor-grab flex-col rounded-lg border border-white/20 bg-zinc-950/30 px-3.5 py-3 shadow-sm transition hover:border-zinc-700 hover:bg-zinc-950/50"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex min-w-0 flex-1 items-start gap-3">
                      <button
                        type="button"
                        onClick={() => handleToggleComplete(task.id)}
                        aria-label="Mark as complete"
                        className="flex h-5 w-5 shrink-0 cursor-pointer items-center justify-center rounded-full transition"
                      >
                        {task.completed ? (
                          <CircleCheck className="h-5 w-5 text-emerald-500" />
                        ) : (
                          <Circle className="h-5 w-5 text-zinc-500 transition hover:text-emerald-500" />
                        )}
                      </button>

                      <div className="flex min-w-0 flex-1 flex-col">
                        <div className="flex min-w-0 items-center gap-2">
                          {task.featured && (
                            <span className="h-2 w-2 shrink-0 rounded-full bg-rose-400 select-none" />
                          )}
                          <span
                            className={`min-w-0 truncate text-sm ${task.completed
                              ? "text-zinc-500 line-through"
                              : "text-zinc-100"
                              }`}
                          >
                            {task.title}
                          </span>
                        </div>

                        <div className="mr-2 mt-2 flex flex-wrap items-center gap-2.5 text-[11px]">
                          <span
                            className={
                              getOverdueDays(task.dueDate)
                                ? "text-red-400"
                                : "text-zinc-400"
                            }
                          >
                            {formatDate(task.dueDate)}
                            {getOverdueDays(task.dueDate) > 0 && (
                              <span>
                                {" "}
                                {getOverdueDays(task.dueDate)} days overdue.
                              </span>
                            )}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div
                      className="flex shrink-0 items-center gap-2"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <button
                        type="button"
                        aria-label="Edit task"
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          handleOpenEdit(task);
                        }}
                        className="cursor-pointer"
                      >
                        <SquarePen className="h-5 w-5 text-zinc-400 hover:text-zinc-200" />
                      </button>

                      <button
                        type="button"
                        aria-label="Delete task"
                        onClick={() => handleRequestDelete(task)}
                        className="cursor-pointer"
                      >
                        <Trash className="h-5 w-5 text-zinc-400 hover:text-rose-400" />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </div>
  );
}
