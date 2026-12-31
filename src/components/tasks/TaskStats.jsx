import { useState } from "react";
import { ClipboardList, Clock, CheckCircle } from "lucide-react";
import { useTaskStats } from "../../hooks/tasks/useTaskStats";
import TaskKPIDetailsModal from "./TaskKPIDetailsModal";

function TaskStats() {
  const { data, isLoading, isError } = useTaskStats();
  const [activeKPI, setActiveKPI] = useState(null);

  const stats = [
    {
      id: 1,
      kpi: "totalTasks",
      title: "Total Tasks",
      count: data?.totalTasks ?? 0,
      icon: ClipboardList,
      color: "text-purple-600",
      bg: "bg-purple-100",
    },
    {
      id: 2,
      kpi: "inProgress",
      title: "In Progress",
      count: data?.inProgress ?? 0,
      icon: Clock,
      color: "text-orange-600",
      bg: "bg-orange-100",
    },
    {
      id: 3,
      kpi: "completed",
      title: "Completed",
      count: data?.completed ?? 0,
      icon: CheckCircle,
      color: "text-green-600",
      bg: "bg-green-100",
    },
  ];

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-8">
        {stats.map((item) => {
          const Icon = item.icon;

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveKPI(item.kpi)}
              aria-label={`View ${item.title} details`}
              className="bg-card rounded-xl border border-gray-500 hover:scale-101 duration-300 shadow-sm p-5 w-full text-left cursor-pointer hover:border-gray-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-100 font-medium">
                    {item.title}
                  </p>

                  <h2 className="text-3xl font-bold text-gray-200 mt-3">
                    {isLoading ? "..." : isError ? "—" : item.count}
                  </h2>
                </div>

                <div className={`p-3 rounded-xl ${item.bg}`}>
                  <Icon size={25} className={item.color} />
                </div>
              </div>
            </button>
          );
        })}
      </div>

      <TaskKPIDetailsModal
        activeKPI={activeKPI}
        onClose={() => setActiveKPI(null)}
      />
    </>
  );
}

export default TaskStats;