import { useTasksContext } from "@/app/providers/TasksProvider";

export function RemoveTask() {
  const {
    taskToDelete,
    setTaskToDelete,
    handleConfirmDelete,
    handleMoveToNotes,
  } = useTasksContext();

  return (
    <>
      {taskToDelete && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          onClick={() => setTaskToDelete(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-xl border border-zinc-800 bg-zinc-900 p-6 shadow-2xl"
          >
            <h3 className="text-base font-semibold text-zinc-100">
              Delete task?
            </h3>
            <p className="mt-2 text-sm text-zinc-400">
              <span className="font-medium text-zinc-200 wrap-break-word">
                {taskToDelete.title}
              </span>{" "}
              will be deleted. This action cannot be undone.
            </p>
            <div className="mt-6 flex justify-end gap-2.5 pt-4 border-t border-white/10">
              <button
                type="button"
                onClick={() => setTaskToDelete(null)}
                className="rounded border cursor-pointer border-white/20 bg-zinc-800 px-3.5 py-2 text-sm font-medium text-zinc-300 transition hover:bg-zinc-700"
              >
                Cancel
              </button>
              <button
                type="button"
                aria-label="Move to notes (Memento)"
                onClick={handleMoveToNotes}
                className="whitespace-nowrap rounded bg-orange-400 text-zinc-50 hover:bg-orange-500 transition-colors cursor-pointer px-4 py-2.5 text-sm font-medium"
              >
                Move to Notes
              </button>
              <button
                type="button"
                aria-label="Confirm delete task"
                onClick={handleConfirmDelete}
                className="whitespace-nowrap rounded bg-red-900 text-zinc-50 hover:bg-red-800 transition-colors cursor-pointer px-4 py-2.5 text-sm font-medium"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
