import { useTasksContext } from "../providers/TasksProvider";
import { Paperclip, RotateCwClock, Sparkle, X } from "lucide-react";

export function EditTaskForm() {
  const {
    editingTask,
    setEditingTask,
    originalNote,
    handleImproveNote,
    isImprovingNote,
    pendingAttachment,
    setPendingAttachment,
    handleRemoveAttachment,
  } = useTasksContext();

  if (!editingTask) return null;

  return (
    <div className="flex flex-col gap-4">
      <div>
        <label className="mb-1.5 block text-sm font-medium text-zinc-400">
          Title
        </label>
        <input
          type="text"
          required
          value={editingTask.title}
          onChange={(e) =>
            setEditingTask({ ...editingTask, title: e.target.value })
          }
          className="w-full rounded border border-white/20 bg-zinc-950 px-3 py-2 text-sm text-zinc-100 outline-none focus:border-orange-400/70 focus:ring-0.5"
        />
      </div>

      <div className="flex items-center justify-between gap-4">
        <div className="flex-1">
          <label className="mb-1.5 block text-sm font-medium text-zinc-400">
            Due date
          </label>
          <input
            type="date"
            value={editingTask.dueDate ?? ""}
            onClick={(e) => {
              const input = e.currentTarget;
              if (typeof input.showPicker === "function") {
                input.showPicker();
              }
            }}
            onChange={(e) =>
              setEditingTask({
                ...editingTask,
                dueDate: e.target.value || null,
              })
            }
            className="w-full rounded border border-white/20 bg-zinc-950 px-3 py-2 text-sm text-zinc-200 outline-none scheme-dark focus:border-orange-400/70"
          />
        </div>

        <label className="mt-5 flex cursor-pointer items-center gap-2 text-sm text-zinc-300">
          <input
            type="checkbox"
            checked={editingTask.featured}
            onChange={(e) =>
              setEditingTask({
                ...editingTask,
                featured: e.target.checked,
              })
            }
            className="h-4 w-4 appearance-none cursor-pointer border border-white/20 bg-zinc-800
                        checked:border-orange-400 checked:bg-orange-400
                        after:block after:text-center after:text-xs after:font-bold after:leading-3.5 after:text-zinc-950
                        checked:after:content-['✓']"
          />
          featured
        </label>
      </div>

      <div>
        <label className="mb-1.5 block text-sm font-medium text-zinc-400">
          Note
        </label>
        <textarea
          rows={12}
          value={editingTask.note}
          onChange={(e) =>
            setEditingTask({ ...editingTask, note: e.target.value })
          }
          placeholder={`Additional notes...

Or subtasks list

[] Subtask 1 
[] Subtask 2                   `}
          className="w-full resize-none rounded border border-white/20 bg-zinc-950 px-3 py-2 text-sm text-zinc-100 placeholder-zinc-500 outline-none focus:border-orange-400/70 focus:ring-0.5"
        />
      </div>

      <div>
        <label className="mb-1.5 block text-sm font-medium text-zinc-300">
          Attachment
        </label>

        {editingTask.attachmentUrl && !pendingAttachment && (
          <div className="mb-2 flex items-center gap-2 rounded border border-white/20 bg-zinc-950 px-3 py-2 text-sm">
            <Paperclip size={14} className="shrink-0 text-zinc-500" />
            <a
              href={editingTask.attachmentUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 truncate text-zinc-300 underline underline-offset-2 hover:text-zinc-100"
            >
              {decodeURIComponent(editingTask.attachmentUrl.split("/").pop() ?? "")}
            </a>
            <button
              type="button"
              onClick={handleRemoveAttachment}
              className="shrink-0 cursor-pointer text-zinc-500 transition-colors hover:text-rose-400"
              aria-label="Remove attachment"
            >
              <X size={14} />
            </button>
          </div>
        )}

        {pendingAttachment && (
          <div className="mb-2 flex items-center gap-2 rounded border border-orange-400/40 bg-zinc-950 px-3 py-2 text-sm">
            <Paperclip size={14} className="shrink-0 text-orange-400" />
            <span className="flex-1 truncate text-zinc-300">
              {pendingAttachment.name}
            </span>
            <button
              type="button"
              onClick={() => setPendingAttachment(null)}
              className="shrink-0 cursor-pointer text-zinc-500 transition-colors hover:text-rose-400"
              aria-label="Cancel selected file"
            >
              <X size={14} />
            </button>
          </div>
        )}

        <label className="flex w-full cursor-pointer items-center gap-2 rounded border border-white/20 bg-zinc-950 px-3 py-2 text-sm text-zinc-500 transition hover:border-orange-400/50 hover:text-zinc-300">
          <Paperclip size={14} className="shrink-0" />
          <span>
            {editingTask.attachmentUrl || pendingAttachment
              ? "Replace file..."
              : "Choose a file..."}
          </span>
          <input
            type="file"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) setPendingAttachment(file);
              e.target.value = "";
            }}
          />
        </label>
      </div>

      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={handleImproveNote}
          disabled={isImprovingNote}
          className="flex cursor-pointer items-center gap-2 text-sm text-amber-400 transition hover:text-amber-300 disabled:opacity-50"
        >
          <Sparkle
            size={17}
            className={isImprovingNote ? "animate-spin" : ""}
          />
          {isImprovingNote ? "Improving Note..." : "Improve Note with AI"}
        </button>
        <button
          type="button"
          onClick={() =>
            setEditingTask({
              ...editingTask,
              note: originalNote,
            })
          }
          disabled={editingTask.note === originalNote}
          className="flex cursor-pointer items-center gap-2 text-sm text-zinc-400 transition enabled:hover:text-zinc-200 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <RotateCwClock size={17} /> Back to the original
        </button>
      </div>
    </div>
  );
}
