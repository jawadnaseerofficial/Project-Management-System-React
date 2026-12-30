
import { X, CalendarDays, CalendarClock, Users, FolderKanban } from "lucide-react";

function ViewProjectModal({ project, onClose, onEdit }) {
  if (!project) return null;

  const members = (project.project_members || [])
    .map((assignment) => assignment.team_members)
    .filter(Boolean);

  const formatDate = (date) => {
    if (!date) return "Not specified";

    return new Date(`${date}T00:00:00`).toLocaleDateString("en-US", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  return (
    <div className="fixed inset-0 z-[60] bg-black/60 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-card text-white w-full max-w-xl rounded-2xl border border-gray-600 shadow-xl p-6 my-auto">
        <div className="flex items-center justify-between gap-3 mb-6">
          <div className="flex items-center gap-2 min-w-0">
            <FolderKanban className="text-purple-400 shrink-0" size={24} />
            <h2 className="text-xl font-bold truncate">Project Details</h2>
          </div>

          <button
            onClick={onClose}
            className="text-gray-400 hover:text-red-400"
          >
            <X size={22} />
          </button>
        </div>

        <div className="space-y-5">
          <div>
            <p className="text-lg text-gray-200 mb-1">Project Name</p>
            <h3 className="text-lg border rounded-xl p-2 font-semibold">
              {project.name}
            </h3>
          </div>

          <div>
            <p className="text-lg text-gray-200 mb-1">Description</p>
            <p className="text-sm text-gray-200 border p-2 rounded-xl">
              {project.description || "No description provided"}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-main rounded-lg p-3 min-w-0">
              <div className="flex items-center gap-2 text-gray-400 mb-2">
                <CalendarDays size={16} />
                <span className="text-xs">Start Date</span>
              </div>
              <p className="text-sm font-medium">
                {formatDate(project.start_date)}
              </p>
            </div>

            <div className="bg-main rounded-lg p-3 min-w-0">
              <div className="flex items-center gap-2 text-gray-400 mb-2">
                <CalendarClock size={16} />
                <span className="text-xs">Deadline</span>
              </div>
              <p className="text-sm font-medium">
                {formatDate(project.deadline)}
              </p>
            </div>
          </div>

          <div>
            <p className="text-xs text-gray-400 mb-2">Project Status</p>
            <span className="inline-flex px-3 py-1.5 rounded-full text-xs font-semibold bg-purple-500/20 text-purple-300">
              {project.status}
            </span>
          </div>

          <div>
            <div className="flex items-center gap-2 mb-3">
              <Users size={17} className="text-gray-400" />
              <p className="text-sm font-semibold">
                Team Members ({members.length})
              </p>
            </div>

            {members.length === 0 ? (
              <p className="text-sm text-gray-400">
                No members assigned to this project.
              </p>
            ) : (
              <div className="flex flex-wrap gap-2">
                {members.map((member) => (
                  <div
                    key={member.id}
                    className="flex items-center gap-2 max-w-full bg-main border border-gray-600 rounded-full px-3 py-2"
                  >
                    {member.image ? (
                      <img
                        src={member.image}
                        alt={member.name}
                        className="w-7 h-7 rounded-full object-cover shrink-0"
                      />
                    ) : (
                      <div className="w-7 h-7 rounded-full bg-purple-500/20 text-purple-300 flex items-center justify-center text-xs font-semibold shrink-0">
                        {member.name?.charAt(0)?.toUpperCase()}
                      </div>
                    )}

                    <span className="text-xs text-gray-200 break-words">
                      {member.name}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="flex justify-end gap-3 mt-7">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-gray-600 hover:bg-gray-700 text-sm"
          >
            Close
          </button>

          <button
            onClick={onEdit}
            className="px-4 py-2 rounded-lg bg-purple-600 hover:bg-purple-700 text-sm"
          >
            Edit Project
          </button>
        </div>
      </div>
    </div>
  );
}

export default ViewProjectModal;
