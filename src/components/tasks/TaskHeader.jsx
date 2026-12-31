
import { List, LayoutGrid, Plus } from "lucide-react";

function TaskHeader({ view, setView, onCreateTask }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div>
        <h1 className="text-2xl font-bold text-gray-200">
          Task Management
        </h1>

        <p className="text-sm text-gray-300 mt-1">
          Manage, assign and track your tasks.
        </p>
      </div>

      <div className="flex items-center gap-3">
        <div className="flex items-center bg-card border border-gray-600 rounded-lg p-1 gap-2">
          <button
            onClick={() => setView("list")}
            className={`p-2 rounded-md transition ${
              view === "list"
                ? "bg-purple-100 text-purple-700"
                : "text-gray-200 hover:bg-hoverr"
            }`}
          >
            <List size={19} />
          </button>

          <button
            onClick={() => setView("kanban")}
            className={`p-2 rounded-md transition ${
              view === "kanban"
                ? "bg-purple-100 text-purple-700"
                : "text-gray-200 hover:bg-hoverr"
            }`}
          >
            <LayoutGrid size={19} />
          </button>
        </div>

        <button
          onClick={onCreateTask}
          className="flex items-center justify-center gap-2 bg-purple-600 hover:bg-purple-700 border border-purple-700 text-white px-4 py-2.5 rounded-lg text-sm font-medium transition"
        >
          <Plus size={18} />
          Create Task
        </button>
      </div>
    </div>
  );
}

export default TaskHeader;
