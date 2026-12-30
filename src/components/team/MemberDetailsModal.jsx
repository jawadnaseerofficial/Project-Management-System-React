
import { useState } from "react";
import { UserPlus, Trash2, Pencil } from "lucide-react";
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
        className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4"
      >
        <div
          onClick={(event) => event.stopPropagation()}
          className="bg-main w-full max-w-md rounded-2xl p-7 relative shadow-2xl"
        >
          <button
            onClick={onClose}
            className="absolute top-4 right-5 cursor-pointer text-gray-200 hover:text-black text-2xl"
          >
            &times;
          </button>

          <div className="flex flex-col items-center text-center">
            {member.image ? (
              <img
                src={member.image}
                alt={member.name}
                className="w-24 h-24 rounded-full object-cover mb-4"
              />
            ) : (
              <div className="w-24 h-24 rounded-full bg-gray-200 flex items-center justify-center text-3xl font-bold mb-4">
                {member.name.charAt(0).toUpperCase()}
              </div>
            )}

            <h2 className="text-2xl font-bold text-gray-200">
              {member.name}
            </h2>

            <p className="text-blue-800 font-medium mt-1">
              {member.role}
            </p>
          </div>

          <div className="border-t mt-6 pt-5 space-y-4">
            <div className="flex justify-between gap-4">
              <span className="text-gray-300">Member ID</span>
              <span className="font-semibold text-gray-300">
                {member.id}
              </span>
            </div>

            <div className="flex justify-between gap-4">
              <span className="text-gray-300">Joined</span>
              <span className="font-semibold text-gray-300">
                {member.created_at
                  ? new Date(member.created_at).toLocaleDateString()
                  : "Not available"}
              </span>
            </div>
          </div>

          {showAssign && (
            <button
              onClick={onAssign}
              className="w-full bg-navigation hover:bg-card text-white py-3 rounded-lg mt-7 transition flex items-center justify-center gap-2"
            >
              <UserPlus size={19} />
              Assign Projects & Tasks
            </button>
          )}

          {onEdit && (
            <button
              onClick={onEdit}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg mt-3 transition flex items-center justify-center gap-2"
            >
              <Pencil size={18} />
              Edit Member
            </button>
          )}

          <button
            onClick={() => setShowDeleteModal(true)}
            className="w-full bg-red-600 hover:bg-red-700 text-white py-3 rounded-lg mt-3 transition flex items-center justify-center gap-2"
          >
            <Trash2 size={18} />
            Remove Member
          </button>

          <button
            onClick={onClose}
            className="w-full bg-navigation hover:bg-card text-gray-100 py-3 rounded-lg mt-3 transition"
          >
            Close
          </button>
        </div>
      </div>

      {showDeleteModal && (
        <div className="fixed inset-0 z-[90] bg-black/60 flex items-center justify-center p-4">
          <div className="bg-card text-white w-full max-w-md rounded-xl border border-gray-600 shadow-xl p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-red-500/15 text-red-400 flex items-center justify-center">
                <Trash2 size={20} />
              </div>

              <h2 className="text-xl font-bold">
                Remove Team Member
              </h2>
            </div>

            <p className="text-sm text-gray-300 leading-6">
              Are you sure you want to remove{" "}
              <span className="font-semibold text-white">
                {member.name}
              </span>
              ? This action cannot be undone.
            </p>

            {deleteMemberMutation.isError && (
              <p className="text-red-400 text-sm mt-3">
                {deleteMemberMutation.error?.response?.data?.message ||
                  deleteMemberMutation.error?.message ||
                  "Unable to remove this team member."}
              </p>
            )}

            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={closeDeleteModal}
                disabled={deleteMemberMutation.isPending}
                className="px-4 py-2 rounded-lg bg-gray-600 hover:bg-gray-700 text-sm disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                onClick={handleDelete}
                disabled={deleteMemberMutation.isPending}
                className="px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-sm disabled:opacity-50"
              >
                {deleteMemberMutation.isPending
                  ? "Removing..."
                  : "Remove Member"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default MemberDetailsModal;
