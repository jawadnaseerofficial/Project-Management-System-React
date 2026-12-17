
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Select from "react-select";

import { projectSchema } from "../../schemas/ProjectSchema";
import { useMembers } from "../../hooks/useMembers";
import { useCreateProject } from "../../hooks/useProjects";

function ProjectForm({ onClose }) {
  const { data: members = [], isLoading: membersLoading } = useMembers();

  const {
    mutate: createProject,
    isPending,
    isError,
    error,
  } = useCreateProject();

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(projectSchema),
    defaultValues: {
      name: "",
      description: "",
      start_date: "",
      deadline: "",
      status: "Not Started",
      assignedMembers: [],
    },
  });

  const memberOptions = members.map((member) => ({
    value: Number(member.id),
    label: member.name,
  }));

  const onSubmit = (formData) => {
    const { assignedMembers, ...projectData } = formData;

    createProject(
      {
        projectData,
        memberIds: assignedMembers.map((member) => member.value),
      },
      {
        onSuccess: () => {
          alert("Project created successfully!");
          onClose();
        },
      }
    );
  };

  const inputClass =
    "w-full bg-main border border-gray-500 rounded-lg p-3 text-white outline-none focus:border-blue-500";

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-card text-white w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl p-6 space-y-4"
      >
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-bold">Create New Project</h2>

          <button
            type="button"
            onClick={onClose}
            className="text-2xl"
          >
            &times;
          </button>
        </div>

        <div>
          <label>Project Name</label>
          <input
            {...register("name")}
            placeholder="Enter project name"
            className={inputClass}
          />
          <p className="text-red-400 text-sm">{errors.name?.message}</p>
        </div>

        <div>
          <label>Description</label>
          <textarea
            {...register("description")}
            placeholder="Describe your project"
            rows="3"
            className={inputClass}
          />
          <p className="text-red-400 text-sm">
            {errors.description?.message}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label>Start Date</label>
            <input
              type="date"
              {...register("start_date")}
              className={inputClass}
            />
            <p className="text-red-400 text-sm">
              {errors.start_date?.message}
            </p>
          </div>

          <div>
            <label>Deadline</label>
            <input
              type="date"
              {...register("deadline")}
              className={inputClass}
            />
            <p className="text-red-400 text-sm">
              {errors.deadline?.message}
            </p>
          </div>
        </div>

        <div>
          <label>Project Status</label>
          <select
            {...register("status")}
            className={inputClass}
          >
            <option value="Not Started">Not Started</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
            <option value="On Hold">On Hold</option>
          </select>

          <p className="text-red-400 text-sm">
            {errors.status?.message}
          </p>
        </div>

        <div>
          <label>Assign Team Members</label>

          <Controller
            name="assignedMembers"
            control={control}
            render={({ field }) => (
              <Select
                {...field}
                isMulti
                isLoading={membersLoading}
                options={memberOptions}
                placeholder="Search and select members..."
                className="text-black mt-2"
                classNamePrefix="react-select"
                value={field.value}
                onChange={field.onChange}
              />
            )}
          />

          <p className="text-red-400 text-sm">
            {errors.assignedMembers?.message}
          </p>
        </div>

        {isError && (
          <p className="text-red-400">{error.message}</p>
        )}

        <button
          type="submit"
          disabled={isPending}
          className="w-full bg-blue-600 hover:bg-blue-800 disabled:opacity-50 p-3 rounded-lg font-bold"
        >
          {isPending ? "Creating..." : "Create Project"}
        </button>
      </form>
    </div>
  );
}

export default ProjectForm;
