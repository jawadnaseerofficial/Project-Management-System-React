import { ClipboardList, Clock, CheckCircle } from "lucide-react";
import { useTaskStats } from "../../hooks/tasks/useTaskStats";

function TaskStats() {
  const { data, isLoading, isError } = useTaskStats();

  const stats = [
    {
      id: 1,
      title: "Total Tasks",
      count: data?.totalTasks ?? 0,
      icon: ClipboardList,
      color: "text-purple-600",
      bg: "bg-purple-100",
    },
    {
      id: 2,
      title: "In Progress",
      count: data?.inProgress ?? 0,
      icon: Clock,
      color: "text-orange-600",
      bg: "bg-orange-100",
    },
    {
      id: 3,
      title: "Completed",
      count: data?.completed ?? 0,
      icon: CheckCircle,
      color: "text-green-600",
      bg: "bg-green-100",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-8">
      {stats.map((item) => {
        const Icon = item.icon;

        return (
          <div
            key={item.id}
            className="bg-card rounded-xl border border-gray-500 hover:scale-101 duration-300 shadow-sm p-5"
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
          </div>
        );
      })}
    </div>
  );
}

export default TaskStats;