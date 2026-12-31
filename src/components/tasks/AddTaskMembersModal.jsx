
import { useState } from "react";
import Select from "react-select";
import { X } from "lucide-react";
import { useQueryClient, useMutation } from "@tanstack/react-query";

import { useMembers } from "../../hooks/team/useMembers";
import { addMembersToTask } from "../../services/taskServices";
import Toast from "../projects/Toast";

function AddTaskMembersModal({ task, onClose }) {
  const [selectedMembers, setSelectedMembers] = useState([]);
  const [toast, setToast] = useState(null);

  const queryClient = useQueryClient();

  const {
    data: members = [],
    isLoading,
    isError,
  } = useMembers();

  const addMembersMutation = useMutation({
    mutationFn: addMembersToTask,

    onSuccess: async (result) => {
      await queryClient.invalidateQueries({
        queryKey: ["tasks"],
      });

      setToast({
        message:
          result.added > 0
            ? `${result.added} member(s) added successfully!`
            : "These members are already assigned to this task.",
        type: "success",
      });

      setTimeout(() => {
        onClose();
      }, 3500);
    },

    onError: (error) => {
      setToast({
        message:
          error.response?.data?.message ||
          error.message ||
          "Unable to assign members. Please try again.",
        type: "error",
      });
    },
  });

  const memberOptions = members
    .filter((member) => member.id)
    .map((member) => ({
      value: Number(member.id),
      label: `${member.name} (${member.role || "Team Member"})`,
    }));

  const handleSubmit = () => {
    if (!selectedMembers.length || addMembersMutation.isPending) return;

    addMembersMutation.mutate({
      taskId: task.id,
      memberIds: selectedMembers.map((member) => member.value),
    });
  };

  return (
    <>
      <div
        className="fixed inset-0 z-[80] bg-black/60 flex items-center justify-center p-4 overflow-y-auto"
        onClick={onClose}
      >
        <div
          className="w-full max-w-2xl mx-auto bg-white text-gray-900 rounded-xl shadow-lg p-6 my-auto"
          onClick={(event) => event.stopPropagation()}
        >
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-2xl font-bold">Add Task Members</h2>
              <p className="text-sm text-gray-500 mt-1">
                {task.title}
              </p>
            </div>

            <button
              type="button"
              onClick={onClose}
              disabled={addMembersMutation.isPending}
              className="text-gray-500 hover:text-red-600 disabled:opacity-50"
            >
              <X size={22} />
            </button>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block font-medium mb-2">
                Select Team Members
              </label>

              {isLoading ? (
                <p className="text-gray-500 text-sm">
                  Loading team members...
                </p>
              ) : isError ? (
                <p className="text-red-500 text-sm">
                  Could not load team members.
                </p>
              ) : (
                <Select
                  isMulti
                  options={memberOptions}
                  value={selectedMembers}
                  onChange={(selected) =>
                    setSelectedMembers(selected || [])
                  }
                  placeholder="Select team members..."
                  noOptionsMessage={() => "No team members found"}
                  closeMenuOnSelect={false}
                  isDisabled={addMembersMutation.isPending}
                  styles={{
                    control: (base, state) => ({
                      ...base,
                      backgroundColor: "#ffffff",
                      borderColor: state.isFocused
                        ? "#2e4333"
                        : "#6b7280",
                      borderRadius: "8px",
                      minHeight: "48px",
                      boxShadow: "none",
                      "&:hover": {
                        borderColor: "#2e4333",
                      },
                    }),
                    input: (base) => ({
                      ...base,
                      color: "#111827",
                    }),
                    placeholder: (base) => ({
                      ...base,
                      color: "#9ca3af",
                      fontSize: "14px",
                    }),
                    multiValue: (base) => ({
                      ...base,
                      backgroundColor: "#e5e7eb",
                      borderRadius: "6px",
                    }),
                    multiValueLabel: (base) => ({
                      ...base,
                      color: "#111827",
                    }),
                    multiValueRemove: (base) => ({
                      ...base,
                      color: "#6b7280",
                      "&:hover": {
                        backgroundColor: "#fee2e2",
                        color: "#dc2626",
                      },
                    }),
                    menu: (base) => ({
                      ...base,
                      backgroundColor: "#ffffff",
                      zIndex: 100,
                    }),
                    option: (base, state) => ({
                      ...base,
                      backgroundColor: state.isFocused
                        ? "#526b58"
                        : "#ffffff",
                      color: state.isFocused
                        ? "#ffffff"
                        : "#111827",
                      cursor: "pointer",
                      fontSize: "14px",
                    }),
                    indicatorSeparator: () => ({
                      display: "none",
                    }),
                    dropdownIndicator: (base) => ({
                      ...base,
                      color: "#6b7280",
                    }),
                  }}
                />
              )}
            </div>

            <p className="text-sm text-gray-500">
              You can select multiple members. Already assigned members
              will not be added again.
            </p>

            {addMembersMutation.isError && (
              <p className="text-red-500 text-sm">
                {addMembersMutation.error?.response?.data?.message ||
                  addMembersMutation.error?.message ||
                  "Something went wrong while assigning members."}
              </p>
            )}

            <div className="flex flex-wrap gap-3 pt-3">
              <button
                type="button"
                onClick={handleSubmit}
                disabled={
                  selectedMembers.length === 0 ||
                  addMembersMutation.isPending ||
                  isLoading ||
                  isError
                }
                className="bg-main hover:bg-navigation text-white px-6 py-3 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {addMembersMutation.isPending
                  ? "Adding..."
                  : `Add Members (${selectedMembers.length})`}
              </button>

              <button
                type="button"
                onClick={onClose}
                disabled={addMembersMutation.isPending}
                className="bg-gray-200 hover:bg-gray-300 px-6 py-3 rounded-lg disabled:opacity-50"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      </div>

      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </>
  );
}

export default AddTaskMembersModal;
