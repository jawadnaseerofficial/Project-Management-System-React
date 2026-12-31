
import { useEffect } from "react";
import { CheckCircle2, XCircle, X } from "lucide-react";

function Toast({ message, type = "success", onClose }) {
  useEffect(() => {
    const timer = setTimeout(onClose, 3500);
    return () => clearTimeout(timer);
  }, [onClose]);

  const isSuccess = type === "success";

  return (
    <div
      className={`fixed top-5 right-5 z-[100] flex items-center gap-3 w-[calc(100%-2rem)] sm:w-auto max-w-sm px-4 py-3 rounded-xl border shadow-2xl backdrop-blur-md animate-in slide-in-from-right-5 duration-300 ${
        isSuccess
          ? "bg-emerald-950/95 border-emerald-500/40 text-emerald-100"
          : "bg-red-950/95 border-red-500/40 text-red-100"
      }`}
    >
      {isSuccess ? (
        <CheckCircle2 className="text-emerald-400 shrink-0" size={22} />
      ) : (
        <XCircle className="text-red-400 shrink-0" size={22} />
      )}

      <p className="text-sm font-medium flex-1">{message}</p>

      <button
        onClick={onClose}
        className="text-gray-400 hover:text-white transition"
        aria-label="Close notification"
      >
        <X size={17} />
      </button>
    </div>
  );
}

export default Toast;
