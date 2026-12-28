import { useForm, Controller } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import Select from "react-select";
import { X } from "lucide-react";
import { useMembers } from "../../hooks/useMembers";
import { useUpdateProject } from "../../hooks/useUpdateProject";

const getToday = () => {
  const today = new Date();

  return `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
};

const projectSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(3, "Project name must be at least 3 characters"),
    description: z.string().trim().min(1, "Description is required"),
    start_date: z
      .string()
      .min(1, "Start date is required")
      .refine((date) => date >= getToday(), {
        message: "Start date cannot be in the past",
      }),
    deadline: z
      .string()
      .min(1, "Deadline is required")
      .refine((date) => date >= getToday(), {
        message: "Deadline cannot be in the past",
      }),
    status: z.enum(["Not Started", "In Progress", "Completed"]),
    memberIds: z.array(z.number()),
  })
  .refine((data) => data.deadline >= data.start_date, {
    message: "Deadline cannot be before the start date",
    path: ["deadline"],
  });

function EditProjectForm({ project, onClose }) {
  const today = getToday();

  const {
    data: members = [],
    isLoading: membersLoading,
    isError: membersError,
  } = useMembers();

  const updateProject = useUpdateProject();

  const existingMembers = (project.project_members || [])
    .map((assignment) => Number(assignment.member_id))
    .filter((id) => !Number.isNaN(id));

  const {
    register,
    handleSubmit,
    control,
    watch,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(projectSchema),
    defaultValues: {
      name: project.name || "",
      description: project.description || "",
      start_date: project.start_date || "",
      deadline: project.deadline || "",
      status: project.status || "Not Started",
      memberIds: existingMembers,
    },
  });

  const startDate = watch("start_date");
  const deadline = watch("deadline");

  const formattedStartDate = startDate
    ? startDate.split("-").reverse().join("/")
    : "";
  const formattedDeadline = deadline
    ? deadline.split("-").reverse().join("/")
    : "";

  const memberOptions = members.map((member) => ({
    value: Number(member.id),
    label: member.name,
  }));

  const onSubmit = async (values) => {
    const { memberIds, ...projectData } = values;

    try {
      await updateProject.mutateAsync({
        projectId: project.id,
        projectData,
        memberIds,
      });

      onClose();
    } catch (error) {
      console.error("Project update failed:", error);
    }
  };

  return (
    <div className="fixed inset-0 z-[70] bg-black/60 flex items-center justify-center p-4 overflow-y-auto">
      <div className="w-full max-w-2xl mx-auto bg-white text-gray-900 rounded-xl shadow-lg p-6 my-auto">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">Edit Project</h2>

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
            <label className="block font-medium mb-1">Project Name</label>
            <input
              {...register("name")}
              type="text"
              placeholder="Enter project name"
              className="w-full border rounded-lg p-3"
            />
            {errors.name && (
              <p className="text-red-500 text-sm mt-1">
                {errors.name.message}
              </p>
            )}
          </div>

          <div>
            <label className="block font-medium mb-1">Description</label>
            <textarea
              {...register("description")}
              placeholder="Enter project description"
              rows={3}
              className="w-full border rounded-lg p-3"
            />
            {errors.description && (
              <p className="text-red-500 text-sm mt-1">
                {errors.description.message}
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block font-medium mb-1">Start Date</label>
              <div className="relative">
                <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-gray-900">
                  {formattedStartDate || "dd/mm/yyyy"}
                </span>
                <input
                  {...register("start_date")}
                  type="date"
                  min={today}
                  onClick={(e) => e.currentTarget.showPicker?.()}
                  className="w-full border rounded-lg p-3 text-transparent bg-transparent border-gray-500 cursor-pointer"
                />
              </div>
              {errors.start_date && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.start_date.message}
                </p>
              )}
            </div>

            <div>
              <label className="block font-medium mb-1">Deadline</label>
              <div className="relative">
                <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-gray-900">
                  {formattedDeadline || "dd/mm/yyyy"}
                </span>
                <input
                  {...register("deadline")}
                  type="date"
                  min={startDate && startDate > today ? startDate : today}
                  onClick={(e) => e.currentTarget.showPicker?.()}
                  className="w-full border rounded-lg p-3 text-transparent bg-transparent border-gray-500 cursor-pointer"
                />
              </div>
              {errors.deadline && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.deadline.message}
                </p>
              )}
            </div>
          </div>

          <div>
            <label className="block font-medium mb-1">Project Status</label>
            <select
              {...register("status")}
              className="w-full border rounded-lg p-3"
            >
              <option value="Not Started">Not Started</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
            </select>
            {errors.status && (
              <p className="text-red-500 text-sm mt-1">
                {errors.status.message}
              </p>
            )}
          </div>

          <div>
            <label className="block font-medium mb-1">
              Assign Team Members
            </label>

            {membersLoading ? (
              <p>Loading team members...</p>
            ) : membersError ? (
              <p className="text-red-500">Could not load team members.</p>
            ) : (
              <Controller
                name="memberIds"
                control={control}
                render={({ field }) => (
                  <Select
                    isMulti
                    options={memberOptions}
                    value={memberOptions.filter((option) =>
                      field.value.includes(option.value)
                    )}
                    onChange={(selected) =>
                      field.onChange(
                        selected ? selected.map((item) => item.value) : []
                      )
                    }
                    placeholder="Select team members..."
                    isClearable
                  />
                )}
              />
            )}
          </div>

          {updateProject.isError && (
            <p className="text-red-500 text-sm">
              {updateProject.error?.response?.data?.message ||
                updateProject.error?.message ||
                "Something went wrong while updating the project."}
            </p>
          )}

          <div className="flex flex-wrap gap-3 pt-3">
            <button
              type="submit"
              disabled={
                updateProject.isPending || membersLoading || membersError
              }
              className="bg-main hover:bg-navigation text-white px-6 py-3 rounded-lg disabled:opacity-50"
            >
              {updateProject.isPending ? "Saving..." : "Save Changes"}
            </button>

            <button
              type="button"
              onClick={onClose}
              className="bg-gray-200 hover:bg-gray-300 px-6 py-3 rounded-lg"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EditProjectForm;
