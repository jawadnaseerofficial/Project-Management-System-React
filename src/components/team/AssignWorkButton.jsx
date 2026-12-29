
import { UserPlus } from "lucide-react";

function AssignWorkButton({ onClick }) {
  return (
    <button
      onClick={onClick}
      className="bg-purple-600 hover:bg-purple-700 text-white px-5 py-3 rounded-lg flex items-center gap-2 transition duration-200 shadow-lg"
    >
      <UserPlus size={19} />
      <span>Assign Work</span>
    </button>
  );
}

export default AssignWorkButton;
