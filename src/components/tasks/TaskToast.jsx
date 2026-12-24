
import { useEffect } from "react";
import { CheckCircle, XCircle, X } from "lucide-react";

function TaskToast({ message, type = "success", onClose }) {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000);

    return () => clearTimeout(timer);
  }, [onClose]);

  const isSuccess = type === "success";

  return (
    <div className="fixed top-6 right-6 z-[70] w-[calc(100%-3rem)] max-w-sm">
      <div className="flex items-center gap-3 bg-card border border-gray-600 rounded-xl p-4 shadow-xl">
        {isSuccess ? (
          <CheckCircle className="text-green-400 shrink-0" size={23} />
        ) : (
          <XCircle className="text-red-400 shrink-0" size={23} />
        )}

        <p className="text-sm text-gray-100 flex-1">{message}</p>

        <button
          onClick={onClose}
          className="text-gray-400 hover:text-white cursor-pointer"
        >
          <X size={18} />
        </button>
      </div>
    </div>
  );
}

export default TaskToast;
