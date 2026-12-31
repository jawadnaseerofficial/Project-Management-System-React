
import Select from "react-select";
import CreatableSelect from "react-select/creatable";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { X } from "lucide-react";

import { taskSchema } from "../../schemas/TaskSchema";
import { useProjects } from "../../hooks/tasks/useProjects";
import { useTeamMembers } from "../../hooks/tasks/useTeamMembers";
import { useUpdateTask } from "../../hooks/tasks/useUpdateTask";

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
    setValue,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(taskSchema),
    defaultValues: {
      title: task.title || "",
      description: task.description || "",
      project_id: task.project_id,
      assigned_to: assignedMemberIds,
      custom_assignees: task.custom_assignees || [],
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
    <div className="fixed inset-0 z-[70] bg-black/60 flex items-center justify-center p-4 overflow-y-auto">
      <div className="w-full max-w-2xl mx-auto bg-white text-gray-900 rounded-xl shadow-lg p-6 my-auto">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">Edit Task</h2>

          <button
            type="button"
            onClick={onClose}
            className="text-gray-500 hover:text-red-600"
          >
            <X size={22} />
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block font-medium mb-1">Task Name</label>

            <input
              type="text"
              placeholder="Enter task name"
              {...register("title")}
              className="w-full border rounded-lg p-3 border-gray-300 text-gray-900"
            />

            {errors.title && (
              <p className="text-red-500 text-sm mt-1">
                {errors.title.message}
              </p>
            )}
          </div>

          <div>
            <label className="block font-medium mb-1">Description</label>

            <textarea
              placeholder="Enter task description"
              rows={3}
              {...register("description")}
              className="w-full border rounded-lg p-3 border-gray-300 text-gray-900"
            />

            {errors.description && (
              <p className="text-red-500 text-sm mt-1">
                {errors.description.message}
              </p>
            )}
          </div>

          <div>
            <label className="block font-medium mb-1">Project</label>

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
                    inputId="task-project"
                    options={options}
                    placeholder={
                      projectsLoading
                        ? "Loading projects..."
                        : "Select Project"
                    }
                    isClearable
                    isDisabled={projectsLoading}
                    value={
                      options.find((option) => option.value === field.value) ||
                      null
                    }
                    onChange={(option) => field.onChange(option?.value)}
                    styles={selectStyles}
                  />
                );
              }}
            />

            {errors.project_id && (
              <p className="text-red-500 text-sm mt-1">
                {errors.project_id.message}
              </p>
            )}
          </div>

          <div>
            <label className="block font-medium mb-1">Assigned Users</label>

            <Controller
              name="assigned_to"
              control={control}
              render={({ field }) => {
                const customAssignees = watch("custom_assignees") || [];

                const selectedOptions = [
                  ...teamMembers
                    .filter((member) => (field.value || []).includes(member.id))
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
                        .filter((option) => typeof option.value === "number")
                        .map((option) => option.value);

                      const customNames = selected
                        .filter((option) => typeof option.value === "string")
                        .map((option) =>
                          option.value.startsWith("custom:")
                            ? option.value.slice(7)
                            : option.value,
                        );

                      field.onChange(memberIds);

                      setValue("custom_assignees", customNames, {
                        shouldValidate: true,
                      });
                    }}
                    styles={selectStyles}
                  />
                );
              }}
            />

            <p className="text-xs text-gray-500 mt-1">
              Select existing members or type a new name and press Enter.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block font-medium mb-1">Priority</label>

              <select
                {...register("priority")}
                className="w-full border rounded-lg p-3 border-gray-300 text-gray-900 bg-white"
              >
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>
            </div>

            <div>
              <label className="block font-medium mb-1">Status</label>

              <select
                {...register("status")}
                className="w-full border rounded-lg p-3 border-gray-300 text-gray-900 bg-white"
              >
                <option value="To Do">To Do</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block font-medium mb-1">Due Date</label>

            <div className="relative">
              <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-gray-900">
                {formattedDueDate || "dd/mm/yyyy"}
              </span>

              <input
                type="date"
                min={today}
                {...register("due_date")}
                onClick={(e) => e.currentTarget.showPicker?.()}
                className="w-full border rounded-lg p-3 text-transparent bg-transparent border-gray-300 cursor-pointer"
              />
            </div>

            {errors.due_date && (
              <p className="text-red-500 text-sm mt-1">
                {errors.due_date.message}
              </p>
            )}
          </div>

          {isError && (
            <p className="text-red-500 text-sm">
              {error?.response?.data?.message || error.message}
            </p>
          )}

          <div className="flex flex-wrap gap-3 pt-3">
            <button
              type="submit"
              disabled={isPending}
              className="bg-main hover:bg-navigation text-white px-6 py-3 rounded-lg disabled:opacity-50"
            >
              {isPending ? "Saving..." : "Save Changes"}
            </button>

            <button
              type="button"
              onClick={onClose}
              className="bg-gray-200 hover:bg-gray-300 text-gray-900 px-6 py-3 rounded-lg"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EditTaskModal;
