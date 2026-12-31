import { useEffect } from "react";
import { X } from "lucide-react";
import { useKPIDetails } from "../../hooks/useKPIDetails";

const titles = {
  totalTasks: "All Tasks",
  inProgress: "In Progress Tasks",
  completed: "Completed Tasks",
};

function TaskKPIDetailsModal({ activeKPI, onClose }) {
  const { data, isLoading, isError, error } = useKPIDetails(
    activeKPI ? "totalTasks" : null
  );

  useEffect(() => {
    if (!activeKPI) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeKPI, onClose]);

  if (!activeKPI) return null;

  const allTasks = data || [];

  const records =
    activeKPI === "inProgress"
      ? allTasks.filter((task) => task.status === "In Progress")
      : activeKPI === "completed"
      ? allTasks.filter((task) => task.status === "Completed")
      : allTasks;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-[70] bg-black/60 flex items-center justify-center p-4"
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className="bg-card w-full max-w-4xl max-h-[85vh] overflow-y-auto rounded-2xl shadow-2xl"
      >
        <div className="flex items-center justify-between p-6 border-b border-white/10">
          <div className="flex items-center gap-3">
            <h2 className="text-2xl font-bold text-gray-100">
              {titles[activeKPI]}
            </h2>

            {!isLoading && !isError && (
              <span className="text-sm text-gray-400">
                {records.length} {records.length === 1 ? "task" : "tasks"}
              </span>
            )}
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-lg text-gray-300 hover:bg-main cursor-pointer"
          >
            <X size={22} />
          </button>
        </div>

        <div className="p-6">
          {isLoading && (
            <p className="text-gray-300">Loading details...</p>
          )}

          {isError && (
            <p className="text-red-400">
              {error?.message || "Something went wrong."}
            </p>
          )}

          {!isLoading && !isError && records.length === 0 && (
            <p className="text-gray-300">No tasks found.</p>
          )}

          {!isLoading && !isError && records.length > 0 && (
            <div className="space-y-3">
              {records.map((item) => (
                <div
                  key={item.id}
                  className="rounded-xl border border-white/10 bg-main p-4"
                >
                  <h3 className="font-semibold text-gray-100">
                    {item.title || item.name || `Record #${item.id}`}
                  </h3>

                  <p className="mt-1 text-sm text-gray-400">
                    {item.status || item.description || ""}
                  </p>

                  {item.due_date && (
                    <p className="mt-2 text-xs text-gray-400">
                      Due: {item.due_date}
                    </p>
                  )}

                  {item.projects?.name && (
                    <p className="mt-2 text-xs text-gray-400">
                      Project: {item.projects.name}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default TaskKPIDetailsModal;