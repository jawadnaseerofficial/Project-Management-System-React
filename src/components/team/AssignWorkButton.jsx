
import { UserPlus } from "lucide-react";

function AssignWorkButton({ onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex items-center justify-center gap-2 bg-purple-600 hover:bg-purple-700 border border-purple-700 text-white px-4 py-2.5 rounded-lg text-sm font-medium transition"
    >
      <UserPlus size={18} />
      Assign Work
    </button>
  );
}

export default AssignWorkButton;
