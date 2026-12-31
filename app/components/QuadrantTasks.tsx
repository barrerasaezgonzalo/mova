import { Task } from "@/app/types";
import { useTasksContext } from "@/app/providers/TasksProvider";
import {
  Circle,
  CircleCheck,
  Paperclip,
  SquarePen,
  StickyNote,
  Trash,
} from "lucide-react";
import { formatDate, getOverdueDays } from "@/app/lib/utils";

export function QuadrantTasks({ task }: { task: Task }) {
  const {
    handleDragStart,
    setDraggedTaskId,
    setDragOverQuadrant,
    draggedTaskId,
    handleToggleComplete,
    handleToggleNote,
    handleOpenEdit,
    handleRequestDelete,
    expandedTaskId,
  } = useTasksContext();

  const isExpanded = expandedTaskId === task.id;
  return (
    <li
      draggable
      onDragStart={(e) => handleDragStart(e, task.id)}
      onDragEnd={() => {
        setDraggedTaskId(null);
        setDragOverQuadrant(null);
      }}
      className={`group relative flex cursor-grab flex-col rounded-lg border bg-zinc-950/30 px-3.5 py-3 shadow-sm transition hover:border-zinc-700 hover:bg-zinc-950/50 ${task.featured ? "border-white/20" : "border-white/20"
        } ${draggedTaskId === task.id ? "opacity-40" : "opacity-100"}`}
    >
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 flex-1 items-start gap-3">
          <button
            type="button"
            onClick={() => handleToggleComplete(task.id)}
            aria-label="Mark as complete"
            className={`flex h-5 w-5 shrink-0 cursor-pointer items-center justify-center rounded-full transition ${task.completed ? "text-zinc-950" : "text-transparent"
              }`}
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
                <span
                  title="Featured"
                  aria-label="Featured"
                  className="h-2 w-2 shrink-0 rounded-full bg-rose-400 select-none"
                />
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

            {(task.dueDate || task.note || task.attachmentUrl) && (
              <div className="mr-2 mt-2 flex flex-wrap items-center gap-2.5 text-[11px]">
                {task.dueDate && (
                  <span className="flex items-center gap-1 text-zinc-400">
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
                  </span>
                )}
                {task.attachmentUrl && (
                  <a
                    href={task.attachmentUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="flex items-center gap-1 text-zinc-500 hover:text-zinc-300 transition-colors"
                  >
                    <Paperclip size={11} />
                    {task.attachmentUrl.split("/").pop()}
                  </a>
                )}
              </div>
            )}
          </div>
        </div>

        <div
          className="relative flex shrink-0 items-center gap-2 self-end"
          onClick={(e) => e.stopPropagation()}
        >
          {task.note && (
            <button
              type="button"
              onClick={() => handleToggleNote(task.id)}
              className="cursor-pointer"
            >
              <StickyNote className="h-5 w-5 text-zinc-400 hover:text-zinc-200" />
            </button>
          )}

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

      {isExpanded && task.note && (
        <div className="mt-2.5 whitespace-pre-wrap border-t border-zinc-800/80 pt-2.5 text-xs text-zinc-300">
          {task.note}
        </div>
      )}
    </li>
  );
}
