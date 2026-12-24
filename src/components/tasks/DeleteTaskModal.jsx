
import { Trash2, X } from "lucide-react";

function DeleteTaskModal({ task, onClose, onConfirm, isPending }) {
  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-[60] p-4">
      <div className="bg-main border border-gray-600 rounded-xl w-full max-w-md p-6 shadow-xl">
        <div className="flex items-center justify-between mb-5">
          <div className="w-12 h-12 rounded-full bg-red-500/10 flex items-center justify-center">
            <Trash2 size={23} className="text-red-400" />
          </div>

          <button
            onClick={onClose}
            disabled={isPending}
            className="text-gray-400 hover:text-white cursor-pointer"
          >
            <X size={22} />
          </button>
        </div>

        <h2 className="text-xl font-semibold text-gray-100">
          Delete Task?
        </h2>

        <p className="text-gray-300 text-sm mt-3 leading-6">
          Are you sure you want to delete{" "}
          <span className="text-white font-semibold">
            "{task.title}"
          </span>
          ? This action cannot be undone.
        </p>

        <div className="flex justify-end gap-3 mt-7">
          <button
            onClick={onClose}
            disabled={isPending}
            className="px-4 py-2 rounded-lg border border-gray-600 text-gray-200 hover:bg-hoverr cursor-pointer disabled:opacity-50"
          >
            Cancel
          </button>

          <button
            onClick={onConfirm}
            disabled={isPending}
            className="px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white cursor-pointer disabled:opacity-50"
          >
            {isPending ? "Deleting..." : "Delete Task"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default DeleteTaskModal;
