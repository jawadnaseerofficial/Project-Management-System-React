
import { X } from "lucide-react";
import { useKPIDetails } from "../../hooks/useKPIDetails";

function KPIDetailsModal({ activeKPI, onClose }) {
  const {
    data,
    isLoading,
    isError,
    error,
  } = useKPIDetails(activeKPI);

  if (!activeKPI) return null;

  const titles = {
    projects: "All Projects",
    totalTasks: "All Tasks",
    completed: "Completed Tasks",
    pending: "Pending Tasks",
    overdue: "Overdue Tasks",
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4"
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className="bg-card w-full max-w-4xl max-h-[85vh] overflow-y-auto rounded-2xl shadow-2xl"
      >
        <div className="flex items-center justify-between p-6 border-b border-white/10">
          <h2 className="text-2xl font-bold text-gray-100">
            {titles[activeKPI]}
          </h2>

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

          {!isLoading && !isError && data?.length === 0 && (
            <p className="text-gray-300">No records found.</p>
          )}

          {!isLoading && !isError && data?.length > 0 && (
            <div className="space-y-3">
              {data.map((item) => (
                <div
                  key={item.id}
                  className="rounded-xl border border-white/10 bg-main p-4"
                >
                  <h3 className="font-semibold text-gray-100">
                    {item.name || item.title || `Record #${item.id}`}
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

export default KPIDetailsModal;
