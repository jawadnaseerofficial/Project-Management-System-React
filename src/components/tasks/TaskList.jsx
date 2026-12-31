import { useState } from "react";
import Select, { components } from "react-select";
import {
  X,
  Users,
  CalendarDays,
  FolderKanban,
  Menu,
} from "lucide-react";

import AddTaskMembersModal from "./AddTaskMembersModal";

const actionOptions = [
  { value: "view", label: "View" },
  { value: "edit", label: "Edit" },
  { value: "addMember", label: "Add Member" },
  { value: "delete", label: "Delete" },
];

const hoverBackground = "var(--color-hoverr, hsl(137.8 8.7% 61.4%))";

const styling = "px-5 py-4 font-medium text-white";

function TaskList({ tasks, onEdit, onDelete }) {
  const [selectedTask, setSelectedTask] = useState(null);
  const [taskForMembers, setTaskForMembers] = useState(null);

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
        image: member.image,
      })),
      ...customMembers.map((name, index) => ({
        key: `custom-${index}-${name}`,
        name,
      })),
    ];
  };

  const formatDate = (date) => {
    if (!date) return "No deadline";

    return new Date(`${date}T00:00:00`).toLocaleDateString("en-US", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  const handleAction = (action, task) => {
    if (action === "view") {
      setSelectedTask(task);
    }

    if (action === "edit") {
      onEdit(task);
    }

    if (action === "addMember") {
      setTaskForMembers(task);
    }

    if (action === "delete") {
      onDelete(task);
    }
  };

  return (
    <div className="bg-card border border-gray-500 rounded-xl shadow-sm mt-6 overflow-visible">
      <div className="p-5 border-b border-gray-100">
        <h2 className="text-lg font-semibold text-gray-100">
          All Tasks
        </h2>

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

                  <td className="px-5 py-4 text-white">
                    {task.priority}
                  </td>

                  <td className="px-5 py-4 text-white">
                    {task.status}
                  </td>

                  <td className="px-5 py-4 text-sm text-white">
                    {task.due_date
                      ? new Date(task.due_date).toLocaleDateString()
                      : "No deadline"}
                  </td>

                  <td className="px-5 py-4 w-28 bg-card overflow-visible">
                    <Select
                      options={actionOptions}
                      value={null}
                      isSearchable={false}
                      onChange={(option) =>
                        option && handleAction(option.value, task)
                      }
                      menuPlacement="auto"
                      components={{
                        IndicatorSeparator: () => null,
                        Placeholder: () => null,
                        DropdownIndicator: (props) => (
                          <components.DropdownIndicator {...props}>
                            <Menu size={22} />
                          </components.DropdownIndicator>
                        ),
                      }}
                      styles={{
                        container: (base) => ({
                          ...base,
                          width: "fit-content",
                        }),
                        control: (base, state) => ({
                          ...base,
                          backgroundColor: state.menuIsOpen
                            ? hoverBackground
                            : "transparent",
                          border: "none",
                          boxShadow: "none",
                          borderRadius: "8px",
                          minHeight: "unset",
                          cursor: "pointer",
                          transition: "background-color 200ms",
                          "&:hover": {
                            backgroundColor: hoverBackground,
                          },
                        }),
                        valueContainer: (base) => ({
                          ...base,
                          padding: 0,
                          margin: 0,
                        }),
                        indicatorsContainer: (base) => ({
                          ...base,
                          padding: 0,
                        }),
                        dropdownIndicator: (base) => ({
                          ...base,
                          display: "flex",
                          padding: "8px",
                          color: "#e5e7eb",
                          "&:hover": {
                            color: "#e5e7eb",
                          },
                        }),
                        menu: (base) => ({
                          ...base,
                          width: "144px",
                          right: 0,
                          left: "auto",
                          marginTop: "8px",
                          marginBottom: "8px",
                          backgroundColor: "#ffffff",
                          borderRadius: "8px",
                          border: "1px solid #e5e7eb",
                          boxShadow:
                            "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)",
                          overflow: "hidden",
                          zIndex: 100,
                        }),
                        menuList: (base) => ({
                          ...base,
                          padding: 0,
                        }),
                        option: (base, state) => ({
                          ...base,
                          backgroundColor: state.isFocused
                            ? hoverBackground
                            : "#ffffff",
                          color: "#000000",
                          cursor: "pointer",
                          fontSize: "14px",
                          lineHeight: "20px",
                          padding: "10px 16px",
                          transition: "background-color 150ms",
                          "&:hover": {
                            backgroundColor: hoverBackground,
                          },
                          "&:active": {
                            backgroundColor: hoverBackground,
                          },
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
        <p className="text-center text-gray-400 py-8">
          No tasks available.
        </p>
      )}

      {selectedTask && (
        <div
          className="fixed inset-0 z-[60] bg-black/60 flex items-center justify-center p-4 overflow-y-auto"
          onClick={() => setSelectedTask(null)}
        >
          <div
            className="w-full max-w-2xl mx-auto bg-white text-gray-900 rounded-xl shadow-lg p-6 my-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center gap-3 mb-6">
              <div className="flex items-center gap-2 min-w-0">
                <FolderKanban
                  className="text-purple-600 shrink-0"
                  size={24}
                />

                <h2 className="text-2xl font-bold truncate">
                  Task Details
                </h2>
              </div>

              <button
                onClick={() => setSelectedTask(null)}
                className="text-gray-500 hover:text-red-600"
              >
                <X size={22} />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block font-medium mb-1">
                  Task Title
                </label>

                <div className="w-full border rounded-lg p-3 text-gray-900">
                  {selectedTask.title}
                </div>
              </div>

              <div>
                <label className="block font-medium mb-1">
                  Description
                </label>

                <div className="w-full border rounded-lg p-3 text-gray-700 min-h-[80px] whitespace-pre-wrap break-words">
                  {selectedTask.description || "No description provided"}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-medium mb-1">
                    Project
                  </label>

                  <div className="w-full border rounded-lg p-3 flex items-center gap-2">
                    <FolderKanban
                      size={18}
                      className="text-purple-600 shrink-0"
                    />

                    <span>
                      {selectedTask.projects?.name || "Project not available"}
                    </span>
                  </div>
                </div>

                <div>
                  <label className="block font-medium mb-1">
                    Due Date
                  </label>

                  <div className="w-full border rounded-lg p-3 flex items-center gap-2">
                    <CalendarDays
                      size={18}
                      className="text-purple-600 shrink-0"
                    />

                    <span>
                      {selectedTask.due_date
                        ? new Date(
                            `${selectedTask.due_date}T00:00:00`
                          ).toLocaleDateString("en-US", {
                            day: "numeric",
                            month: "long",
                            year: "numeric",
                          })
                        : "No deadline"}
                    </span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-medium mb-2">
                    Priority
                  </label>

                  <span className="inline-flex px-3 py-2 rounded-lg text-sm font-semibold bg-purple-100 text-purple-700">
                    {selectedTask.priority}
                  </span>
                </div>

                <div>
                  <label className="block font-medium mb-2">
                    Status
                  </label>

                  <span className="inline-flex px-3 py-2 rounded-lg text-sm font-semibold bg-purple-100 text-purple-700">
                    {selectedTask.status}
                  </span>
                </div>
              </div>

              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Users size={18} className="text-purple-600" />

                  <label className="font-medium">
                    Team Members ({getAssignedPeople(selectedTask).length})
                  </label>
                </div>

                {getAssignedPeople(selectedTask).length === 0 ? (
                  <p className="text-sm text-gray-500 border rounded-lg p-3">
                    No members assigned to this task.
                  </p>
                ) : (
                  <div className="flex flex-wrap gap-2">
                    {getAssignedPeople(selectedTask).map((person) => (
                      <div
                        key={person.key}
                        className="flex items-center gap-2 max-w-full bg-gray-50 border rounded-lg px-3 py-2"
                      >
                        {person.image ? (
                          <img
                            src={person.image}
                            alt={person.name}
                            className="w-8 h-8 rounded-full object-cover shrink-0"
                          />
                        ) : (
                          <div className="w-8 h-8 rounded-full bg-purple-100 text-purple-700 flex items-center justify-center text-sm font-semibold shrink-0">
                            {person.name?.charAt(0)?.toUpperCase()}
                          </div>
                        )}

                        <span className="text-sm text-gray-700 break-words">
                          {person.name}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="flex flex-wrap justify-end gap-3 pt-3">
              <button
                onClick={() => setSelectedTask(null)}
                className="bg-gray-200 hover:bg-gray-300 text-gray-900 px-6 py-3 rounded-lg"
              >
                Close
              </button>

              <button
                onClick={() => {
                  const task = selectedTask;
                  setSelectedTask(null);
                  onEdit(task);
                }}
                className="bg-main hover:bg-navigation text-white px-6 py-3 rounded-lg"
              >
                Edit Task
              </button>
            </div>
          </div>
        </div>
      )}

      {taskForMembers && (
        <AddTaskMembersModal
          task={taskForMembers}
          onClose={() => setTaskForMembers(null)}
        />
      )}
    </div>
  );
}

export default TaskList;