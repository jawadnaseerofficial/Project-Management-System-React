import { useState } from "react";
import { CalendarDays, UserRound, GripVertical } from "lucide-react";

const columns = [
  {
    title: "To Do",
    status: "To Do",
    color: "border-blue-500",
  },
  {
    title: "In Progress",
    status: "In Progress",
    color: "border-yellow-500",
  },
  {
    title: "Completed",
    status: "Completed",
    color: "border-green-500",
  },
];

function KanbanBoard({ tasks, onStatusChange, isUpdating }) {
  const [draggedTask, setDraggedTask] = useState(null);

  const handleDragStart = (event, task) => {
    event.dataTransfer.setData("taskId", String(task.id));
    setDraggedTask(task.id);
  };

  const handleDragEnd = () => {
    setDraggedTask(null);
  };

  const handleDrop = (event, newStatus) => {
    event.preventDefault();

    const taskId = event.dataTransfer.getData("taskId");
    const task = tasks.find((item) => String(item.id) === taskId);

    if (task && task.status !== newStatus) {
      onStatusChange(task, newStatus);
    }

    setDraggedTask(null);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-6">
      {columns.map((column) => {
        const columnTasks = tasks.filter(
          (task) => task.status === column.status
        );

        return (
          <div
            key={column.status}
            onDragOver={(event) => event.preventDefault()}
            onDrop={(event) => handleDrop(event, column.status)}
            className={`bg-card border border-gray-600 border-t-4 ${column.color} rounded-xl p-4 min-h-[400px]`}
          >
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-semibold text-gray-100">
                {column.title}
              </h2>

              <span className="bg-hoverr text-gray-200 text-xs font-medium px-3 py-1 rounded-full">
                {columnTasks.length}
              </span>
            </div>

            <div className="space-y-4">
              {columnTasks.map((task) => {
                const assignedMembers =
                  task.task_assignees?.map(
                    (assignment) => assignment.team_members?.name
                  ).filter(Boolean) || [];

                return (
                  <div
                    key={task.id}
                    draggable={!isUpdating}
                    onDragStart={(event) => handleDragStart(event, task)}
                    onDragEnd={handleDragEnd}
                    className={`bg-main border border-gray-600 rounded-xl p-4 cursor-grab active:cursor-grabbing transition hover:border-purple-500 ${
                      draggedTask === task.id
                        ? "opacity-40"
                        : "opacity-100"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-gray-100 font-medium text-sm break-words">
                        {task.title}
                      </h3>

                      <GripVertical
                        size={18}
                        className="text-gray-400 shrink-0"
                      />
                    </div>

                    {task.description && (
                      <p className="text-gray-400 text-xs mt-2 line-clamp-2">
                        {task.description}
                      </p>
                    )}

                    {task.projects?.name && (
                      <p className="text-purple-400 text-xs mt-3">
                        {task.projects.name}
                      </p>
                    )}

                    <div className="flex items-center justify-between gap-2 mt-4">
                      <span
                        className={`text-xs px-2.5 py-1 rounded-full ${
                          task.priority === "High"
                            ? "bg-red-500/15 text-red-400"
                            : task.priority === "Medium"
                              ? "bg-yellow-500/15 text-yellow-400"
                              : "bg-green-500/15 text-green-400"
                        }`}
                      >
                        {task.priority}
                      </span>

                      {task.due_date && (
                        <span className="flex items-center gap-1 text-gray-400 text-xs">
                          <CalendarDays size={13} />
                          {task.due_date}
                        </span>
                      )}
                    </div>

                    <div className="border-t border-gray-700 mt-4 pt-3">
                      <div className="flex items-start gap-2">
                        <UserRound
                          size={15}
                          className="text-gray-400 mt-0.5 shrink-0"
                        />

                        <div className="flex flex-wrap gap-1">
                          {assignedMembers.length > 0 ? (
                            assignedMembers.map((name, index) => (
                              <span
                                key={`${task.id}-${index}`}
                                className="text-gray-300 text-xs"
                              >
                                {name}
                                {index < assignedMembers.length - 1
                                  ? ","
                                  : ""}
                              </span>
                            ))
                          ) : (
                            <span className="text-gray-500 text-xs">
                              Unassigned
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}

              {columnTasks.length === 0 && (
                <div className="border border-dashed border-gray-600 rounded-lg py-10 text-center">
                  <p className="text-gray-500 text-sm">
                    Drop tasks here
                  </p>
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default KanbanBoard;