
import { useEffect, useState } from "react";
import Select from "react-select";
import { useMemberAssignments } from "../../hooks/team/useMemberAssignments";
import { useSaveMemberAssignments } from "../../hooks/team/useSaveMemberAssignments";

function AssignWorkModal({
  isOpen,
  onClose,
  member,
  members = [],
}) {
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
      className="fixed inset-0 z-[60] bg-black/70 flex items-center justify-center p-4"
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className="bg-white w-full max-w-xl rounded-2xl p-7 shadow-2xl"
      >
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">
              Assign Work
            </h2>
            <p className="text-gray-500 text-sm mt-1">
              Assign projects and tasks to a team member
            </p>
          </div>

          <button
            onClick={onClose}
            className="text-gray-500 hover:text-black text-2xl"
          >
            &times;
          </button>
        </div>

        {!member && (
          <div className="mb-6">
            <label className="block text-gray-700 font-semibold mb-2">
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
            />
          </div>
        )}

        {activeMember && (
          <p className="text-gray-600 text-sm mb-5">
            Assigning work to <strong>{activeMember.name}</strong>
          </p>
        )}

        {!activeMember && (
          <p className="text-gray-500 text-sm">
            Select a team member to continue.
          </p>
        )}

        {activeMember && isLoading && (
          <p className="text-gray-600 py-4">
            Loading projects and tasks...
          </p>
        )}

        {activeMember && isError && (
          <p className="text-red-600 py-4">
            {error.message}
          </p>
        )}

        {activeMember && data && (
          <div className="space-y-6">
            <div>
              <label className="block text-gray-700 font-semibold mb-2">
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
              />
            </div>

            <div>
              <label className="block text-gray-700 font-semibold mb-2">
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
              />
            </div>

            {saveAssignments.isError && (
              <p className="text-red-600 text-sm">
                {saveAssignments.error.message}
              </p>
            )}

            <div className="flex gap-3 pt-2">
              <button
                onClick={onClose}
                disabled={saveAssignments.isPending}
                className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 py-3 rounded-lg"
              >
                Cancel
              </button>

              <button
                onClick={handleSave}
                disabled={saveAssignments.isPending}
                className="flex-1 bg-purple-600 hover:bg-purple-700 disabled:opacity-60 text-white py-3 rounded-lg"
              >
                {saveAssignments.isPending
                  ? "Saving..."
                  : "Save Assignments"}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default AssignWorkModal;
