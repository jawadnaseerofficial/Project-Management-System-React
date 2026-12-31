
import Select from "react-select";
import CreatableSelect from "react-select/creatable";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { taskSchema } from "../../schemas/TaskSchema";
import { useProjects } from "../../hooks/tasks/useProjects";
import { useTeamMembers } from "../../hooks/tasks/useTeamMembers";
import { useCreateTask } from "../../hooks/tasks/useCreateTask";

function CreateTaskModal({ onClose }) {
  const { data: projects = [], isLoading: projectsLoading } = useProjects();

  const { data: teamMembers = [], isLoading: membersLoading } =
    useTeamMembers();

  const { mutate, isPending, isError, error } = useCreateTask();

  const {
    register,
    control,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(taskSchema),
    defaultValues: {
      title: "",
      description: "",
      project_id: undefined,
      assigned_to: [],
      custom_assignees: [],
      priority: "Medium",
      status: "To Do",
      due_date: "",
    },
  });

  const onSubmit = (data) => {
    mutate(data, {
      onSuccess: () => {
        onClose();
      },
    });
  };

  const today = new Date().toLocaleDateString("en-CA");

  const dueDateValue = watch("due_date");

  const formattedDueDate = dueDateValue
    ? dueDateValue.split("-").reverse().join("/")
    : "";

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
      <div className="bg-white p-6 rounded-xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
        <h2 className="text-xl font-semibold text-black mb-5">
          Create Task
        </h2>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Task Name
            </label>

            <input
              type="text"
              placeholder="Enter task name"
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
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Description
            </label>

            <textarea
              placeholder="Enter task description"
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
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Project
            </label>

            <Controller
              name="project_id"
              control={control}
              render={({ field }) => (
                <Select
                  inputId="task-project"
                  components={{
                    IndicatorSeparator: () => null,
                  }}
                  options={projects.map((project) => ({
                    value: project.id,
                    label: project.name,
                  }))}
                  placeholder={
                    projectsLoading
                      ? "Loading projects..."
                      : "Select Project"
                  }
                  isClearable
                  isDisabled={projectsLoading}
                  value={
                    projects
                      .map((project) => ({
                        value: project.id,
                        label: project.name,
                      }))
                      .find((option) => option.value === field.value) || null
                  }
                  onChange={(option) => field.onChange(option?.value)}
                />
              )}
            />

            {errors.project_id && (
              <p className="text-red-400 text-sm mt-1">
                {errors.project_id.message}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Assigned Users
            </label>

            <Controller
              name="assigned_to"
              control={control}
              render={({ field }) => {
                const customAssignees = watch("custom_assignees") || [];

                const selectedOptions = [
                  ...teamMembers
                    .filter((member) =>
                      (field.value || []).includes(member.id)
                    )
                    .map((member) => ({
                      value: member.id,
                      label: member.name,
                    })),

                  ...customAssignees.map((name) => ({
                    value: `custom:${name}`,
                    label: name,
                  })),
                ];

                return (
                  <CreatableSelect
                    inputId="task-assignees"
                    components={{
                      IndicatorSeparator: () => null,
                    }}
                    options={teamMembers.map((member) => ({
                      value: member.id,
                      label: member.name,
                    }))}
                    placeholder={
                      membersLoading
                        ? "Loading team members..."
                        : "Select or type a name..."
                    }
                    isMulti
                    isClearable
                    isDisabled={membersLoading}
                    value={selectedOptions}
                    formatCreateLabel={(inputValue) =>
                      `Add "${inputValue}" as custom assignee`
                    }
                    onChange={(options) => {
                      const selected = options || [];

                      const memberIds = selected
                        .filter(
                          (option) => typeof option.value === "number"
                        )
                        .map((option) => option.value);

                      const customNames = selected
                        .filter(
                          (option) => typeof option.value === "string"
                        )
                        .map((option) =>
                          option.value.startsWith("custom:")
                            ? option.value.slice(7)
                            : option.value
                        );

                      field.onChange(memberIds);

                      setValue("custom_assignees", customNames, {
                        shouldValidate: true,
                      });
                    }}
                  />
                );
              }}
            />

            <p className="text-xs text-gray-500 mt-1">
              Select existing members or type a new name and press Enter.
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Priority
            </label>

            <select
              {...register("priority")}
              className="w-full p-3 rounded-lg border border-gray-300 bg-transparent text-gray-700"
            >
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Status
            </label>

            <select
              {...register("status")}
              className="w-full p-3 rounded-lg border border-gray-300 bg-transparent text-gray-700"
            >
              <option value="To Do">To Do</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Due Date
            </label>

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
              {isPending ? "Creating..." : "Create Task"}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}

export default CreateTaskModal;
