
import { UserPlus } from "lucide-react";

function MemberDetailsModal({
  member,
  onClose,
  onAssign,
  showAssign = true,
}) {
  if (!member) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4"
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className="bg-white w-full max-w-md rounded-2xl p-7 relative shadow-2xl"
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-5 text-gray-500 hover:text-black text-2xl"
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

          <h2 className="text-2xl font-bold text-gray-800">
            {member.name}
          </h2>

          <p className="text-blue-600 font-medium mt-1">
            {member.role}
          </p>
        </div>

        <div className="border-t mt-6 pt-5 space-y-4">
          <div className="flex justify-between gap-4">
            <span className="text-gray-500">Member ID</span>
            <span className="font-semibold text-gray-800">
              {member.id}
            </span>
          </div>

          <div className="flex justify-between gap-4">
            <span className="text-gray-500">Joined</span>
            <span className="font-semibold text-gray-800">
              {member.created_at
                ? new Date(member.created_at).toLocaleDateString()
                : "Not available"}
            </span>
          </div>
        </div>

        {showAssign && (
          <button
            onClick={onAssign}
            className="w-full bg-purple-600 hover:bg-purple-700 text-white py-3 rounded-lg mt-7 transition flex items-center justify-center gap-2"
          >
            <UserPlus size={19} />
            Assign Projects & Tasks
          </button>
        )}

        <button
          onClick={onClose}
          className="w-full bg-gray-200 hover:bg-gray-300 text-gray-800 py-3 rounded-lg mt-3 transition"
        >
          Close
        </button>
      </div>
    </div>
  );
}

export default MemberDetailsModal;
