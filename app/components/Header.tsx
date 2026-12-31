import { useTasksContext } from "@/app/providers/TasksProvider";
import { LogOut } from "lucide-react";
import { Search } from "./Search";

export function Header() {
  const { handleLogoutUser, view, setView } = useTasksContext();

  return (
    <header className="flex items-center gap-4">
      <div className="flex flex-col shrink-0">
        <h1 className="text-3xl text-zinc-100 font-bold tracking-widest">
          MOVA
        </h1>
        <p className="text-sm text-zinc-400">Capture. Organize. Do.</p>
      </div>

      <div className="flex-1">
        <Search />
      </div>

      <nav className="flex items-center gap-1 shrink-0 rounded border border-white/10 bg-zinc-900 p-1">
        <button
          onClick={() => setView("board")}
          className={`cursor-pointer rounded-md px-3 py-1.5 text-sm transition-colors ${view === "board"
              ? "bg-zinc-700 text-zinc-100"
              : "text-zinc-500 hover:text-zinc-300"
            }`}
        >
          Board
        </button>
        <button
          onClick={() => setView("calendar")}
          className={`cursor-pointer rounded px-3 py-1.5 text-sm transition-colors ${view === "calendar"
              ? "bg-zinc-700 text-zinc-100"
              : "text-zinc-500 hover:text-zinc-300"
            }`}
        >
          Calendar
        </button>
      </nav>

      <div
        onClick={handleLogoutUser}
        className="flex items-center text-zinc-400 gap-2 text-sm hover:text-rose-400 cursor-pointer shrink-0"
      >
        <LogOut size={24} />
        Sign out
      </div>
    </header>
  );
}
