import Select from "react-select";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { taskSchema } from "../../schemas/TaskSchema";
import { useProjects } from "../../hooks/tasks/useProjects";
import { useTeamMembers } from "../../hooks/tasks/useTeamMembers";
import { useUpdateTask } from "../../hooks/tasks/useUpdateTask";

function EditTaskModal({ task, onClose }) {
  const { data: projects = [], isLoading: projectsLoading } = useProjects();
  const { data: teamMembers = [], isLoading: membersLoading } =
    useTeamMembers();

  const { mutate, isPending, isError, error } = useUpdateTask();

  const assignedMemberIds =
    task.task_assignees?.map((assignment) => assignment.member_id) || [];

  const initialDueDate = task.due_date ? task.due_date.split("T")[0] : "";

  const {
    register,
    control,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(taskSchema),
    defaultValues: {
      title: task.title || "",
      description: task.description || "",
      project_id: task.project_id,
      assigned_to: assignedMemberIds,
      priority: task.priority || "Medium",
      status: task.status || "To Do",
      due_date: initialDueDate,
    },
  });

  const onSubmit = (data) => {
    mutate(
      {
        taskId: task.id,
        taskData: data,
      },
      {
        onSuccess: () => {
          onClose();
        },
      },
    );
  };

  const today = new Date().toLocaleDateString("en-CA");
  const dueDateValue = watch("due_date");

  const formattedDueDate = dueDateValue
    ? dueDateValue.split("-").reverse().join("/")
    : "";

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
      <div className="bg-white p-6 rounded-xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
        <h2 className="text-xl font-semibold text-black mb-5">Edit Task</h2>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <input
              type="text"
              placeholder="Task Title"
              {...register("title")}
              className="w-full p-3 rounded-lg border border-gray-300 bg-transparent text-black"
            />
            {errors.title && (
              <p className="text-red-400 text-sm mt-1">
                {errors.title.message}
              </p>
            )}
          </div>

          <div>
            <textarea
              placeholder="Description"
              rows="3"
              {...register("description")}
              className="w-full p-3 rounded-lg border border-gray-300 bg-transparent text-black"
            />
            {errors.description && (
              <p className="text-red-400 text-sm mt-1">
                {errors.description.message}
              </p>
            )}
          </div>

          <div>
            <Controller
              name="project_id"
              control={control}
              render={({ field }) => {
                const options = projects.map((project) => ({
                  value: project.id,
                  label: project.name,
                }));

                return (
                  <Select
                    options={options}
                    placeholder={
                      projectsLoading ? "Loading projects..." : "Select Project"
                    }
                    isClearable
                    isDisabled={projectsLoading}
                    value={
                      options.find((option) => option.value === field.value) ||
                      null
                    }
                    onChange={(option) => field.onChange(option?.value)}
                  />
                );
              }}
            />
            {errors.project_id && (
              <p className="text-red-400 text-sm mt-1">
                {errors.project_id.message}
              </p>
            )}
          </div>

          <div>
            <Controller
              name="assigned_to"
              control={control}
              render={({ field }) => (
                <Select
                  options={teamMembers.map((member) => ({
                    value: member.id,
                    label: member.name,
                  }))}
                  placeholder={
                    membersLoading
                      ? "Loading team members..."
                      : "Select Assigned Users"
                  }
                  isMulti
                  isClearable
                  isDisabled={membersLoading}
                  value={teamMembers
                    .filter((member) => field.value.includes(member.id))
                    .map((member) => ({
                      value: member.id,
                      label: member.name,
                    }))}
                  onChange={(options) =>
                    field.onChange(
                      options ? options.map((option) => option.value) : [],
                    )
                  }
                />
              )}
            />
          </div>

          <div>
            <select
              {...register("priority")}
              className="w-full p-3 rounded-lg border border-gray-300 bg-transparent text-gray-500 focus:text-gray-600"
            >
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
          </div>

          <div>
            <select
              {...register("status")}
              className="w-full p-3 rounded-lg border border-gray-300 bg-transparent text-gray-500 focus:text-gray-600"
            >
              <option value="To Do">To Do</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
            </select>
          </div>

          <div>
            <div className="relative">
              <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-gray-500">
                {formattedDueDate || "dd/mm/yyyy"}
              </span>
              <input
                type="date"
                min={today}
                {...register("due_date")}
                onClick={(e) => e.currentTarget.showPicker?.()}
                className="w-full p-3 rounded-lg border border-gray-300 text-transparent bg-transparent cursor-pointer"
              />
            </div>
            {errors.due_date && (
              <p className="text-red-400 text-sm mt-1">
                {errors.due_date.message}
              </p>
            )}
          </div>

          {isError && (
            <p className="text-red-400 text-sm">
              {error?.response?.data?.message || error.message}
            </p>
          )}

          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-main rounded-lg border border-gray-600 hover:bg-navigation text-white cursor-pointer"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={isPending}
              className="px-4 py-2 rounded-lg bg-purple-600 text-white cursor-pointer hover:bg-purple-700 disabled:opacity-50"
            >
              {isPending ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EditTaskModal;
