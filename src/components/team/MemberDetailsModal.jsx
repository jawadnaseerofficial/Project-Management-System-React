
import { useState } from "react";
import { UserPlus, Trash2, Pencil, X } from "lucide-react";
import { useDeleteMember } from "../../hooks/team/useDeleteMember";

function MemberDetailsModal({
  member,
  onClose,
  onAssign,
  onEdit,
  showAssign = true,
}) {
  const deleteMemberMutation = useDeleteMember();
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  if (!member) return null;

  const handleDelete = async () => {
    try {
      await deleteMemberMutation.mutateAsync(member.id);
      setShowDeleteModal(false);
      onClose();
    } catch (error) {
      console.error("Member deletion failed:", error);
    }
  };

  const closeDeleteModal = () => {
    if (deleteMemberMutation.isPending) return;

    setShowDeleteModal(false);
    deleteMemberMutation.reset();
  };

  return (
    <>
      <div
        onClick={onClose}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 overflow-y-auto"
      >
        <div
          onClick={(event) => event.stopPropagation()}
          className="relative w-full max-w-2xl mx-auto my-auto rounded-xl bg-white p-6 text-gray-900 shadow-lg"
        >
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-2xl font-bold">Team Member Details</h2>

            <button
              type="button"
              onClick={onClose}
              className="text-gray-500 transition hover:text-red-600"
            >
              <X size={22} />
            </button>
          </div>

          <div className="flex flex-col items-center text-center">
            {member.image ? (
              <img
                src={member.image}
                alt={member.name}
                className="mb-4 h-24 w-24 rounded-full border border-gray-200 object-cover"
              />
            ) : (
              <div className="mb-4 flex h-24 w-24 items-center justify-center rounded-full bg-purple-100 text-3xl font-bold text-purple-700">
                {member.name.charAt(0).toUpperCase()}
              </div>
            )}

            <h3 className="text-xl font-bold text-gray-900">
              {member.name}
            </h3>

            <p className="mt-1 text-sm font-medium text-gray-500">
              {member.role}
            </p>
          </div>

          <div className="mt-6 space-y-4 border-t border-gray-200 pt-5">
            <div className="flex justify-between gap-4 text-sm">
              <span className="text-gray-500">Member ID</span>
              <span className="font-semibold text-gray-800">
                {member.id}
              </span>
            </div>

            <div className="flex justify-between gap-4 text-sm">
              <span className="text-gray-500">Joined</span>
              <span className="font-semibold text-gray-800">
                {member.created_at
                  ? new Date(member.created_at).toLocaleDateString()
                  : "Not available"}
              </span>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            {showAssign && (
              <button
                type="button"
                onClick={onAssign}
                className="flex items-center justify-center gap-2 rounded-lg bg-main px-6 py-3 text-white transition hover:bg-navigation"
              >
                <UserPlus size={18} />
                Assign Projects & Tasks
              </button>
            )}

            {onEdit && (
              <button
                type="button"
                onClick={onEdit}
                className="flex items-center justify-center gap-2 rounded-lg bg-gray-200 px-6 py-3 text-gray-900 transition hover:bg-gray-300"
              >
                <Pencil size={17} />
                Edit Member
              </button>
            )}

            <button
              type="button"
              onClick={() => setShowDeleteModal(true)}
              className="flex items-center justify-center gap-2 rounded-lg border border-red-200 bg-red-50 px-6 py-3 text-red-600 transition hover:bg-red-100"
            >
              <Trash2 size={17} />
              Remove Member
            </button>
          </div>
        </div>
      </div>

      {showDeleteModal && (
        <div className="fixed inset-0 z-[90] flex items-center justify-center bg-black/60 p-4 overflow-y-auto">
          <div className="w-full max-w-lg mx-auto my-auto rounded-xl bg-white p-6 text-gray-900 shadow-lg">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-2xl font-bold">Remove Team Member</h2>

              <button
                type="button"
                onClick={closeDeleteModal}
                disabled={deleteMemberMutation.isPending}
                className="text-gray-500 transition hover:text-red-600 disabled:opacity-50"
              >
                <X size={22} />
              </button>
            </div>

            <p className="text-sm leading-6 text-gray-600">
              Are you sure you want to remove{" "}
              <span className="font-semibold text-gray-900">
                {member.name}
              </span>
              ? This action cannot be undone.
            </p>

            {deleteMemberMutation.isError && (
              <p className="mt-4 text-sm text-red-500">
                {deleteMemberMutation.error?.response?.data?.message ||
                  deleteMemberMutation.error?.message ||
                  "Unable to remove this team member."}
              </p>
            )}

            <div className="flex flex-wrap gap-3 pt-6">
              <button
                type="button"
                onClick={handleDelete}
                disabled={deleteMemberMutation.isPending}
                className="rounded-lg bg-red-600 px-6 py-3 text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {deleteMemberMutation.isPending
                  ? "Removing..."
                  : "Remove Member"}
              </button>

              <button
                type="button"
                onClick={closeDeleteModal}
                disabled={deleteMemberMutation.isPending}
                className="rounded-lg bg-gray-200 px-6 py-3 text-gray-900 transition hover:bg-gray-300 disabled:opacity-50"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default MemberDetailsModal;
