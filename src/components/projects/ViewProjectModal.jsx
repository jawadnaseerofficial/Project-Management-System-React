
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
      <div className="w-full max-w-2xl mx-auto bg-white text-gray-900 rounded-xl shadow-lg p-6 my-auto">
        <div className="flex justify-between items-center gap-3 mb-6">
          <div className="flex items-center gap-2 min-w-0">
            <FolderKanban className="text-purple-600 shrink-0" size={24} />
            <h2 className="text-2xl font-bold truncate">Project Details</h2>
          </div>

          <button
            onClick={onClose}
            className="text-gray-500 hover:text-red-600"
          >
            <X size={22} />
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block font-medium mb-1">Project Name</label>
            <div className="w-full border rounded-lg p-3 text-gray-900">
              {project.name}
            </div>
          </div>

          <div>
            <label className="block font-medium mb-1">Description</label>
            <div className="w-full border rounded-lg p-3 text-gray-700 min-h-[80px] whitespace-pre-wrap">
              {project.description || "No description provided"}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-medium mb-1">Start Date</label>
              <div className="w-full border rounded-lg p-3 flex items-center gap-2">
                <CalendarDays size={18} className="text-purple-600 shrink-0" />
                <span>{formatDate(project.start_date)}</span>
              </div>
            </div>

            <div>
              <label className="block font-medium mb-1">Deadline</label>
              <div className="w-full border rounded-lg p-3 flex items-center gap-2">
                <CalendarClock size={18} className="text-purple-600 shrink-0" />
                <span>{formatDate(project.deadline)}</span>
              </div>
            </div>
          </div>

          <div>
            <label className="block font-medium mb-2">Project Status</label>
            <span className="inline-flex px-3 py-2 rounded-lg text-sm font-semibold bg-purple-100 text-purple-700">
              {project.status}
            </span>
          </div>

          <div>
            <div className="flex items-center gap-2 mb-3">
              <Users size={18} className="text-purple-600" />
              <label className="font-medium">
                Team Members ({members.length})
              </label>
            </div>

            {members.length === 0 ? (
              <p className="text-sm text-gray-500 border rounded-lg p-3">
                No members assigned to this project.
              </p>
            ) : (
              <div className="flex flex-wrap gap-2">
                {members.map((member) => (
                  <div
                    key={member.id}
                    className="flex items-center gap-2 max-w-full bg-gray-50 border rounded-lg px-3 py-2"
                  >
                    {member.image ? (
                      <img
                        src={member.image}
                        alt={member.name}
                        className="w-8 h-8 rounded-full object-cover shrink-0"
                      />
                    ) : (
                      <div className="w-8 h-8 rounded-full bg-purple-100 text-purple-700 flex items-center justify-center text-sm font-semibold shrink-0">
                        {member.name?.charAt(0)?.toUpperCase()}
                      </div>
                    )}

                    <span className="text-sm text-gray-700 break-words">
                      {member.name}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-wrap justify-end gap-3 pt-3">
          <button
            onClick={onClose}
            className="bg-gray-200 hover:bg-gray-300 text-gray-900 px-6 py-3 rounded-lg"
          >
            Close
          </button>

          <button
            onClick={onEdit}
            className="bg-main hover:bg-navigation text-white px-6 py-3 rounded-lg"
          >
            Edit Project
          </button>
        </div>
      </div>
    </div>
  );
}

export default ViewProjectModal;
