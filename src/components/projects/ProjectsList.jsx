
import {
  FolderKanban,
  CalendarDays,
  CalendarClock,
  Users,
  CircleCheck,
  Clock3,
} from "lucide-react";

import { useProjects } from "../../hooks/useProjects";

function ProjectsList() {
  const {
    data: projects = [],
    isLoading,
    isError,
    error,
  } = useProjects();

  const formatDate = (date) => {
    if (!date) return "Not specified";

    return new Date(`${date}T00:00:00`).toLocaleDateString("en-US", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="bg-card w-full max-w-full min-h-[30rem] h-auto mx-auto px-4 sm:px-6 text-white overflow-hidden mt-10 rounded-2xl border hover:border-gray-300 border-gray-400 hover:scale-[1.005] duration-200">

      <div>
        <div className="flex items-center gap-2 mt-5">
          <FolderKanban size={28} className="text-hoverr" />

          <h2 className="font-semibold text-[18px]">Projects</h2>

          <span className="ml-auto text-sm  text-gray-300">
            {projects.length} Projects
          </span>
        </div>

        <div className="border-b border-gray-500/40 w-full py-3" />
      </div>

      {isLoading ? (
        <div className="w-full min-h-[350px] flex flex-col items-center justify-center gap-4">
          <div className="w-10 h-10 border-4 border-gray-500/30 border-t-blue-500 rounded-full animate-spin" />

          <p className="text-sm text-gray-300">
            Loading projects...
          </p>
        </div>

      ) : isError ? (

        <div className="w-full min-h-[350px] flex flex-col items-center justify-center gap-3">
          <p className="text-red-400 font-semibold">
            Unable to load projects
          </p>

          <p className="text-gray-400 text-sm text-center">
            {error.message}
          </p>
        </div>

      ) : projects.length === 0 ? (

        <div className="w-full min-h-[350px] flex flex-col items-center justify-center gap-3">
          <FolderKanban size={35} className="text-gray-500" />

          <h3 className="font-semibold">
            No Projects Yet
          </h3>

          <p className="text-gray-400 text-sm text-center">
            Create your first project to see it here.
          </p>
        </div>

      ) : (

        <div className="w-full mt-4 pb-4">

          {projects.map((project) => {
            const members = project.project_members || [];

            const assignedMembers = members
              .map((assignment) => assignment.team_members)
              .filter(Boolean);

            return (
              <div
                key={project.id}
                className="flex flex-col sm:flex-row sm:items-center gap-3 w-full px-2 py-4 rounded-sm hover:bg-[hsl(137.8_8.7%_61.4%)] duration-200 border-b border-white/10"
              >

                <div className="flex items-center gap-3 min-w-0 sm:w-[35%]">

                  <div className="shrink-0">

                    {assignedMembers.length > 0 ? (

                      <div className="flex items-center -space-x-3">

                        {assignedMembers.slice(0, 3).map((member) => (
                          <div
                            key={member.id}
                            title={member.name}
                            className="w-12 h-12 rounded-full border-2 border-gray-900 overflow-hidden bg-blue-500/20 flex items-center justify-center"
                          >
                            {member.image ? (
                              <img
                                src={member.image}
                                alt={member.name}
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <span className="text-blue-400 font-semibold">
                                {member.name?.charAt(0)?.toUpperCase()}
                              </span>
                            )}
                          </div>
                        ))}

                        {assignedMembers.length > 3 && (
                          <div className="w-12 h-12 rounded-full border-2 border-gray-900 bg-gray-700 flex items-center justify-center text-xs font-semibold text-white">
                            +{assignedMembers.length - 3}
                          </div>
                        )}

                      </div>

                    ) : (

                      <div className="w-12 h-12 rounded-full bg-blue-500/15 text-blue-400 flex items-center justify-center">
                        <FolderKanban size={22} />
                      </div>

                    )}

                  </div>

                  <div className="min-w-0">
                    <h2 className="text-[14px] font-bold truncate">
                      {project.name}
                    </h2>

                    <p className="text-[12px] text-gray-300 line-clamp-2">
                      {project.description || "No description provided"}
                    </p>
                  </div>

                </div>

                <div className="flex flex-wrap items-center gap-x-50 gap-y-2 sm:flex-1 sm:justify-center text-[12px] text-gray-300">

                  <div className="flex items-center gap-2">
                    <CalendarDays size={15} />

                    <span>
                      {formatDate(project.start_date)}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <CalendarClock size={15} />

                    <span>
                      {formatDate(project.deadline)}
                    </span>
                  </div>

                </div>

                <div className="flex items-center justify-between sm:justify-end gap-4 sm:w-[25%]">

                  <div className="flex items-center gap-2">

                    {project.status === "Completed" ? (
                      <CircleCheck
                        size={16}
                        className="text-emerald-400"
                      />
                    ) : (
                      <Clock3
                        size={16}
                        className="text-blue-400"
                      />
                    )}

                    <span className="text-[12px] font-semibold">
                      {project.status}
                    </span>

                  </div>

                  <div className="flex items-center gap-2">
                    <Users size={15} className="text-gray-400" />

                    <span className="text-[12px] text-gray-300">
                      {members.length} Members
                    </span>
                  </div>

                </div>

                {assignedMembers.length > 0 && (
                  <div className="flex items-center gap-2 flex-wrap sm:hidden">

                    {assignedMembers.map((member) => (
                      <div
                        key={member.id}
                        className="flex items-center gap-2"
                      >

                        {member.image ? (
                          <img
                            src={member.image}
                            alt={member.name}
                            className="w-8 h-8 rounded-full object-cover"
                          />
                        ) : (
                          <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center text-xs">
                            {member.name?.charAt(0)?.toUpperCase()}
                          </div>
                        )}

                        <span className="text-xs text-gray-300">
                          {member.name}
                        </span>

                      </div>
                    ))}

                  </div>
                )}

              </div>
            );
          })}

        </div>
      )}

    </div>
  );
}

export default ProjectsList;
