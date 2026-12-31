import { useState } from "react";
import Select from "react-select";
import { X, UserPlus } from "lucide-react";
import { useQueryClient, useMutation } from "@tanstack/react-query";

import { useMembers } from "../../hooks/team/useMembers";
import { addMembersToProject } from "../../services/MemberServices";
import Toast from "./Toast";

function AddProjectMembersModal({ project, onClose }) {
  const [selectedMembers, setSelectedMembers] = useState([]);
  const [toast, setToast] = useState(null);

  const queryClient = useQueryClient();

  const {
    data: members = [],
    isLoading,
    isError,
  } = useMembers();

  const addMembersMutation = useMutation({
    mutationFn: addMembersToProject,

    onSuccess: async (result) => {
      await queryClient.invalidateQueries({
        queryKey: ["projects"],
      });

      setToast({
        message:
          result.added > 0
            ? `${result.added} member(s) added successfully!`
            : "These members are already assigned to this project.",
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
      value: member.id,
      label: `${member.name} (${member.role || "Team Member"})`,
    }));

  const handleSubmit = () => {
    if (!selectedMembers.length || addMembersMutation.isPending) return;

    addMembersMutation.mutate({
      projectId: project.id,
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
              <h2 className="text-2xl font-bold">Add Project Members</h2>
              <p className="text-sm text-gray-500 mt-1">
                {project.name}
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
                      borderColor: state.isFocused ? "#2e4333" : "#6b7280",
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
                    singleValue: (base) => ({
                      ...base,
                      color: "#111827",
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
                        ? "#f3f4f6"
                        : "#ffffff",
                      color: "#111827",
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
                    clearIndicator: (base) => ({
                      ...base,
                      color: "#6b7280",
                    }),
                  }}
                />
              )}
            </div>

            <p className="text-sm text-gray-500">
              You can select multiple members. Already assigned members will
              not be added again.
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
                className="bg-main hover:bg-navigation text-white px-6 py-3 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              >
                <UserPlus size={17} />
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

export default AddProjectMembersModal;