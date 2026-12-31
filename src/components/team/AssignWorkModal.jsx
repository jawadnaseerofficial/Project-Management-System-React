
import { useEffect, useState } from "react";
import Select from "react-select";
import { X } from "lucide-react";
import { useMemberAssignments } from "../../hooks/team/useMemberAssignments";
import { useSaveMemberAssignments } from "../../hooks/team/useSaveMemberAssignments";

const selectStyles = {
  control: (base, state) => ({
    ...base,
    minHeight: "48px",
    borderRadius: "8px",
    borderColor: state.isFocused ? "#9ca3af" : "#d1d5db",
    boxShadow: "none",
    "&:hover": {
      borderColor: "#9ca3af",
    },
  }),
  menu: (base) => ({
    ...base,
    zIndex: 80,
  }),
  option: (base, state) => ({
    ...base,
    backgroundColor: state.isSelected
      ? "#9333ea"
      : state.isFocused
        ? "#f3e8ff"
        : "#ffffff",
    color: state.isSelected ? "#ffffff" : "#374151",
    cursor: "pointer",
  }),
  multiValue: (base) => ({
    ...base,
    backgroundColor: "#f3e8ff",
    borderRadius: "6px",
  }),
  multiValueLabel: (base) => ({
    ...base,
    color: "#7e22ce",
  }),
  multiValueRemove: (base) => ({
    ...base,
    color: "#7e22ce",
    "&:hover": {
      backgroundColor: "#e9d5ff",
      color: "#6b21a8",
    },
  }),
  placeholder: (base) => ({
    ...base,
    color: "#6b7280",
  }),
  valueContainer: (base) => ({
    ...base,
    padding: "4px 12px",
  }),
  input: (base) => ({
    ...base,
    color: "#111827",
  }),
  singleValue: (base) => ({
    ...base,
    color: "#111827",
  }),
};

function AssignWorkModal({ isOpen, onClose, member, members = [] }) {
  const [activeMember, setActiveMember] = useState(member || null);
  const [selectedProjects, setSelectedProjects] = useState([]);
  const [selectedTasks, setSelectedTasks] = useState([]);

  const {
    data,
    isLoading,
    isError,
    error,
  } = useMemberAssignments(activeMember?.id, isOpen);

  const saveAssignments = useSaveMemberAssignments();

  useEffect(() => {
    if (isOpen) {
      setActiveMember(member || null);
      setSelectedProjects([]);
      setSelectedTasks([]);
    }
  }, [isOpen, member]);

  useEffect(() => {
    if (data) {
      setSelectedProjects(data.projectIds);
      setSelectedTasks(data.taskIds);
    }
  }, [data]);

  if (!isOpen) return null;

  const memberOptions = members.map((item) => ({
    value: item.id,
    label: item.name,
  }));

  const projectOptions =
    data?.projects.map((project) => ({
      value: project.id,
      label: project.name,
    })) || [];

  const taskOptions =
    data?.tasks.map((task) => ({
      value: task.id,
      label: task.title,
    })) || [];

  const handleSave = () => {
    if (!data || !activeMember) return;

    saveAssignments.mutate(
      {
        memberId: activeMember.id,
        projectIds: selectedProjects,
        taskIds: selectedTasks,
        previousProjectIds: data.projectIds,
        previousTaskIds: data.taskIds,
      },
      {
        onSuccess: onClose,
      }
    );
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-[70] flex items-center justify-center bg-black/60 p-4 overflow-y-auto"
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className="w-full max-w-2xl mx-auto my-auto rounded-xl bg-white p-6 text-gray-900 shadow-lg"
      >
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold">Assign Work</h2>

          <button
            type="button"
            onClick={onClose}
            className="text-gray-500 transition hover:text-red-600"
          >
            <X size={22} />
          </button>
        </div>

        {!member && (
          <div className="mb-4">
            <label className="mb-1 block font-medium">
              Select Team Member
            </label>

            <Select
              options={memberOptions}
              value={
                memberOptions.find(
                  (option) => option.value === activeMember?.id
                ) || null
              }
              onChange={(option) => {
                const selected = members.find(
                  (item) => item.id === option?.value
                );

                setActiveMember(selected || null);
                setSelectedProjects([]);
                setSelectedTasks([]);
              }}
              placeholder="Choose a team member..."
              isClearable
              noOptionsMessage={() => "No team members found"}
              styles={selectStyles}
            />
          </div>
        )}

        {activeMember && (
          <div className="mb-5 rounded-lg border border-purple-100 bg-purple-50 p-3">
            <p className="text-sm text-gray-700">
              Assigning work to{" "}
              <strong className="font-semibold text-purple-700">
                {activeMember.name}
              </strong>
            </p>
          </div>
        )}

        {!activeMember && (
          <p className="rounded-lg border border-gray-200 bg-gray-50 p-4 text-sm text-gray-500">
            Select a team member to continue.
          </p>
        )}

        {activeMember && isLoading && (
          <p className="py-4 text-sm text-gray-500">
            Loading projects and tasks...
          </p>
        )}

        {activeMember && isError && (
          <p className="rounded-lg bg-red-50 p-3 text-sm text-red-500">
            {error.message}
          </p>
        )}

        {activeMember && data && (
          <div className="space-y-4">
            <div>
              <label className="mb-1 block font-medium">
                Assign Projects
              </label>

              <Select
                isMulti
                options={projectOptions}
                value={projectOptions.filter((option) =>
                  selectedProjects.includes(option.value)
                )}
                onChange={(options) =>
                  setSelectedProjects(
                    (options || []).map((option) => option.value)
                  )
                }
                placeholder="Select projects..."
                noOptionsMessage={() => "No projects found"}
                styles={selectStyles}
              />
            </div>

            <div>
              <label className="mb-1 block font-medium">
                Assign Tasks
              </label>

              <Select
                isMulti
                options={taskOptions}
                value={taskOptions.filter((option) =>
                  selectedTasks.includes(option.value)
                )}
                onChange={(options) =>
                  setSelectedTasks(
                    (options || []).map((option) => option.value)
                  )
                }
                placeholder="Select tasks..."
                noOptionsMessage={() => "No tasks found"}
                styles={selectStyles}
              />
            </div>

            {saveAssignments.isError && (
              <p className="text-sm text-red-500">
                {saveAssignments.error.message}
              </p>
            )}

            <div className="flex flex-wrap gap-3 pt-3">
              <button
                type="button"
                onClick={handleSave}
                disabled={saveAssignments.isPending}
                className="bg-main hover:bg-navigation text-white px-6 py-3 rounded-lg disabled:opacity-50"
              >
                {saveAssignments.isPending
                  ? "Saving..."
                  : "Save Assignments"}
              </button>

              <button
                type="button"
                onClick={onClose}
                disabled={saveAssignments.isPending}
                className="bg-gray-200 hover:bg-gray-300 text-gray-900 px-6 py-3 rounded-lg disabled:opacity-50"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default AssignWorkModal;
