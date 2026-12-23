import Select from "react-select";
import { useProjects } from "../../hooks/tasks/useProjects";
import { useTeamMembers } from "../../hooks/tasks/useTeamMembers";

function CreateTaskModal({ onClose }) {
  const { data: projects = [], isLoading: projectsLoading } = useProjects();
  const { data: teamMembers = [], isLoading: membersLoading } =
    useTeamMembers();

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
      <div className="bg-main p-6 rounded-xl w-full max-w-lg">
        <h2 className="text-xl font-semibold text-white mb-5">Create Task</h2>

        <form className="space-y-4">
          <input
            type="text"
            placeholder="Task Title"
            className="w-full p-3 rounded-lg border border-gray-300 bg-transparent text-white"
          />

          <textarea
            placeholder="Description"
            rows="3"
            className="w-full p-3 rounded-lg border border-gray-300 bg-transparent text-white"
          />

          <Select
            options={projects.map((project) => ({
              value: project.id,
              label: project.name,
            }))}
            placeholder={
              projectsLoading ? "Loading projects..." : "Select Project"
            }
            isClearable
            isDisabled={projectsLoading}
          />

          <Select
            options={teamMembers.map((member) => ({
              value: member.id,
              label: member.name,
            }))}
            placeholder={
              membersLoading
                ? "Loading team members..."
                : "Select Assigned User"
            }
            isClearable
            isDisabled={membersLoading}
          />

          <select
            defaultValue="Medium"
            className="w-full p-3 rounded-lg border border-gray-300 bg-transparent text-gray-100 focus:text-gray-600"
          >
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>

          <select
            defaultValue="To Do"
            className="w-full p-3 rounded-lg border focus:text-gray-600 border-gray-300 bg-transparent text-white"
          >
            <option value="To Do">To Do</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
          </select>

          <input
            type="date"
            className="w-full p-3 rounded-lg border border-gray-300 text-white"
          />

          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-card rounded-lg border border-gray-600 hover:bg-hoverr hover:text-gray-600 text-white cursor-pointer"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="px-4 py-2 rounded-lg bg-purple-600 text-white cursor-pointer hover:bg-purple-700"
            >
              Create Task
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CreateTaskModal;
