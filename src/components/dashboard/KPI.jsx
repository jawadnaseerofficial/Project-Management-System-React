
import {
  FolderKanban,
  ListTodo,
  CircleCheck,
  Clock,
  CircleAlert,
} from "lucide-react";

const colorStyles = {
  blue: {
    icon: "bg-blue-50 text-blue-600",
    trend: "bg-emerald-50 text-emerald-600",
    value: "text-gray-200",
  },

  purple: {
    icon: "bg-purple-50 text-purple-600",
    trend: "bg-emerald-50 text-emerald-600",
    value: "text-gray-200",
  },

  green: {
    icon: "bg-emerald-50 text-emerald-600",
    trend: "bg-emerald-50 text-emerald-600",
    value: "text-emerald-400",
  },

  orange: {
    icon: "bg-amber-50 text-amber-600",
    trend: "bg-amber-50 text-amber-600",
    value: "text-amber-300",
  },

  red: {
    icon: "bg-rose-50 text-rose-600",
    trend: "bg-rose-50 text-rose-600",
    value: "text-rose-500",
  },
};

function KPI({
  title,
  value,
  icon: Icon,
  color = "blue",
  trend,
  status,
  percentage,
  onClick,
}) {
  const styles = colorStyles[color] || colorStyles.blue;

  return (
    <button
      type="button"
      onClick={onClick}
      className="relative text-left rounded-2xl duration-200 border border-white/30 hover:border-gray-300 hover:scale-101 bg-card p-8 w-[16rem] shadow-sm overflow-hidden cursor-pointer"
    >
      <div className="flex items-center justify-between">
        <div
          className={`flex h-10 w-14 items-center relative right-5 bottom-5 justify-center rounded-xl ${styles.icon}`}
        >
          <Icon size={21} />
        </div>

        {trend && (
          <span
            className={`rounded-full px-3 absolute left-[10rem] bottom-[9rem] py-1 text-xs font-medium ${styles.trend}`}
          >
            {trend}
          </span>
        )}
      </div>

      <div className="space-y-3">
        <p className="font-bold text-[20px] text-center text-gray-200">
          {title}
        </p>

        <h2
          className={`text-3xl relative top-5 right-4 font-bold ${styles.value}`}
        >
          {value}
        </h2>
      </div>

      <div className="absolute bottom-5 right-5 flex gap-2 text-xs text-gray-200">
        <span>{status}</span>
        {percentage && <span>{percentage}</span>}
      </div>
    </button>
  );
}

export default KPI;
