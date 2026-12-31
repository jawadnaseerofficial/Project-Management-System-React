import { useState } from "react";
import Select from "react-select";
import {
  X,
  Users,
  CalendarDays,
  FolderKanban,
  Flag,
  CircleCheck,
} from "lucide-react";

const actionOptions = [
  { value: "view", label: "View" },
  { value: "edit", label: "Edit" },
  { value: "delete", label: "Delete" },
];

const styling = "px-5 py-4 font-medium text-white";

function TaskList({ tasks, onEdit, onDelete }) {
  const [selectedTask, setSelectedTask] = useState(null);

  const getAssignedPeople = (task) => {
    const members =
      task.task_assignees
        ?.map((assignment) => assignment.team_members)
        .filter(Boolean) || [];

    const customMembers = task.custom_assignees || [];

    return [
      ...members.map((member) => ({
        key: `member-${member.id}`,
        name: member.name,
      })),
      ...customMembers.map((name, index) => ({
        key: `custom-${index}-${name}`,
        name,
      })),
    ];
  };

  const handleAction = (action, task) => {
    if (action === "view") {
      setSelectedTask(task);
    }

    if (action === "edit") {
      onEdit(task);
    }

    if (action === "delete") {
      onDelete(task);
    }
  };

  return (
    <div className="bg-card border border-gray-500 rounded-xl shadow-sm mt-6 overflow-visible">
      <div className="p-5 border-b border-gray-100">
        <h2 className="text-lg font-semibold text-gray-100">All Tasks</h2>
        <p className="text-sm text-gray-200 mt-1">
          Manage and track your project tasks.
        </p>
      </div>

      <div className="overflow-visible">
        <table className="w-full text-left">
          <thead className="bg-card border-b text-gray-200 text-md">
            <tr>
              <th className={styling}>Task</th>
              <th className={styling}>Assigned</th>
              <th className={styling}>Priority</th>
              <th className={styling}>Status</th>
              <th className={styling}>Due Date</th>
              <th className={styling}>Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100">
            {tasks.map((task) => {
              const assignedPeople = getAssignedPeople(task);

              return (
                <tr key={task.id} className="hover:bg-hoverr transition">
                  <td className="px-5 py-4">
                    <button
                      onClick={() => setSelectedTask(task)}
                      className="font-medium text-white hover:text-gray-500 text-left cursor-pointer"
                    >
                      {task.title}
                    </button>

                    <p className="text-xs text-white mt-1">
                      {task.description || "No description"}
                    </p>
                  </td>

                  <td className="px-5 py-4 text-sm text-white">
                    {assignedPeople.length > 0 ? (
                      <div className="flex items-center flex-wrap gap-2">
                        {assignedPeople.slice(0, 2).map((person) => (
                          <span key={person.key}>{person.name}</span>
                        ))}

                        {assignedPeople.length > 2 && (
                          <button
                            onClick={() => setSelectedTask(task)}
                            className="text-purple-700 hover:text-purple-400 font-medium cursor-pointer"
                          >
                            +{assignedPeople.length - 2} more
                          </button>
                        )}
                      </div>
                    ) : (
                      "Unassigned"
                    )}
                  </td>

                  <td className="px-5 py-4 text-white">{task.priority}</td>

                  <td className="px-5 py-4 text-white">{task.status}</td>

                  <td className="px-5 py-4 text-sm text-white">
                    {task.due_date
                      ? new Date(task.due_date).toLocaleDateString()
                      : "No deadline"}
                  </td>

                  <td className="px-5 py-4 w-28 bg-card overflow-visible">
                    <Select
                      options={actionOptions}
                      value={null}
                      placeholder="Edit"
                      isSearchable={false}
                      onChange={(option) =>
                        option && handleAction(option.value, task)
                      }
                      menuPlacement="auto"
                      components={{
                        IndicatorSeparator: () => null,
                        DropdownIndicator: () => null,
                      }}
                      styles={{
                        control: (base) => ({
                          ...base,
                          backgroundColor: "transparent",
                        }),
                        placeholder: (base) => ({
                          ...base,
                          color: "white",
                        }),
                      }}
                    />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {tasks.length === 0 && (
        <p className="text-center text-gray-400 py-8">No tasks available.</p>
      )}

      {selectedTask && (
        <div
          className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4"
          onClick={() => setSelectedTask(null)}
        >
          <div
            className="bg-main border border-gray-600 rounded-xl w-full max-w-xl max-h-[85vh] overflow-y-auto shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between p-6 border-b border-gray-600">
              <div>
                <h2 className="text-xl font-semibold text-gray-100">
                  Task Details
                </h2>

                <p className="text-sm text-gray-400 mt-1">
                  Complete information about this task.
                </p>
              </div>

              <button
                onClick={() => setSelectedTask(null)}
                className="text-gray-300 hover:text-white cursor-pointer"
              >
                <X size={22} />
              </button>
            </div>

            <div className="p-6 space-y-6">
              <div>
                <p className="text-sm text-gray-400 mb-2">Task Title</p>

                <h3 className="text-lg font-semibold text-gray-100">
                  {selectedTask.title}
                </h3>
              </div>

              <div>
                <p className="text-sm text-gray-400 mb-2">Description</p>

                <div className="bg-card border border-gray-600 rounded-lg p-4">
                  <p className="text-sm text-gray-200 whitespace-pre-wrap break-words">
                    {selectedTask.description || "No description provided."}
                  </p>
                </div>
              </div>

              <div>
                <div className="flex items-center gap-2 mb-3">
                  <FolderKanban size={18} className="text-purple-400" />

                  <p className="text-sm text-gray-400">Project</p>
                </div>

                <p className="text-gray-100 font-medium">
                  {selectedTask.projects?.name || "Project not available"}
                </p>
              </div>

              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Users size={18} className="text-purple-400" />

                  <p className="text-sm text-gray-400">
                    Assigned Members ({getAssignedPeople(selectedTask).length})
                  </p>
                </div>

                <div className="space-y-3">
                  {getAssignedPeople(selectedTask).length > 0 ? (
                    getAssignedPeople(selectedTask).map((person) => (
                      <div
                        key={person.key}
                        className="flex items-center gap-3 p-3 rounded-lg bg-card border border-gray-600"
                      >
                        <div className="w-10 h-10 rounded-full bg-purple-600 flex items-center justify-center text-white font-semibold">
                          {person.name?.charAt(0).toUpperCase()}
                        </div>

                        <p className="text-gray-100 font-medium">
                          {person.name}
                        </p>
                      </div>
                    ))
                  ) : (
                    <p className="text-gray-400 text-sm">
                      No members assigned.
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-card border border-gray-600 rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Flag size={17} className="text-purple-400" />

                    <p className="text-sm text-gray-400">Priority</p>
                  </div>

                  <p className="text-gray-100 font-medium">
                    {selectedTask.priority}
                  </p>
                </div>

                <div className="bg-card border border-gray-600 rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <CircleCheck size={17} className="text-purple-400" />

                    <p className="text-sm text-gray-400">Status</p>
                  </div>

                  <p className="text-gray-100 font-medium">
                    {selectedTask.status}
                  </p>
                </div>

                <div className="bg-card border border-gray-600 rounded-lg p-4 sm:col-span-2">
                  <div className="flex items-center gap-2 mb-2">
                    <CalendarDays size={17} className="text-purple-400" />

                    <p className="text-sm text-gray-400">Due Date</p>
                  </div>

                  <p className="text-gray-100 font-medium">
                    {selectedTask.due_date
                      ? new Date(selectedTask.due_date).toLocaleDateString()
                      : "No deadline"}
                  </p>
                </div>
              </div>
            </div>

            <div className="p-6 border-t border-gray-600">
              <button
                onClick={() => setSelectedTask(null)}
                className="w-full py-2.5 rounded-lg bg-purple-600 hover:bg-purple-700 text-white font-medium cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default TaskList;
