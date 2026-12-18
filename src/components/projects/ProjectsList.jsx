
import { useState } from "react";

import AsyncSelect from "react-select/async";

import {
  FolderKanban,
  CalendarDays,
  CalendarClock,
  Users,
  CircleCheck,
  Clock3,
  ChevronLeft,
  ChevronRight,
  Search,
  X,
} from "lucide-react";

import { useProjects } from "../../hooks/useProjects";

import { searchProjects } from "../../services/ProjectServices";

const PAGE_SIZE = 15;

function ProjectsList() {
  const [page, setPage] = useState(0);
  const [search, setSearch] = useState("");

  const {
    data,
    isLoading,
    isFetching,
    isError,
    error,
  } = useProjects(page, search);

  const projects = data?.projects || [];
  const totalProjects = data?.total || 0;

  const totalPages = Math.max(
    1,
    Math.ceil(totalProjects / PAGE_SIZE)
  );

  const formatDate = (date) => {
    if (!date) return "Not specified";

    return new Date(`${date}T00:00:00`).toLocaleDateString(
      "en-US",
      {
        day: "numeric",
        month: "short",
        year: "numeric",
      }
    );
  };


  const loadProjectOptions = async (inputValue) => {
    if (!inputValue.trim()) return [];

    const results = await searchProjects(inputValue);

    return results.map((project) => ({
      value: project.name,
      label: project.name,
      id: project.id,
    }));
  };


  const handleSearchChange = (selectedOption) => {
    setPage(0);
    setSearch(selectedOption?.value || "");
  };


  const clearSearch = () => {
    setSearch("");
    setPage(0);
  };

  const handleNextPage = () => {
    if (page < totalPages - 1) {
      setPage((previousPage) => previousPage + 1);
    }
  };

  const handlePreviousPage = () => {
    if (page > 0) {
      setPage((previousPage) => previousPage - 1);
    }
  };


  return (
    <div className="w-full mt-8">

      <div className="flex justify-center p-6">

        <div className="w-full sm:max-w-md relative">

          <div className="absolute left-3 top-1/2 -translate-y-1/2 z-10 text-gray-400">
            <Search size={18} />
          </div>

          <AsyncSelect
            cacheOptions
            defaultOptions={false}
            loadOptions={loadProjectOptions}
            onChange={handleSearchChange}
            value={
              search
                ? {
                    value: search,
                    label: search,
                  }
                : null
            }
            placeholder="Search projects..."
            noOptionsMessage={({ inputValue }) =>
              inputValue
                ? "No projects found"
                : "Start typing a project name..."
            }
            loadingMessage={() => "Searching projects..."}
            isClearable
            styles={{
              control: (base, state) => ({
                ...base,
                backgroundColor: "var(--color-card, #1f2937)",
                borderColor: state.isFocused
                  ? "#2d4a31"
                  : "#4b5563",
                borderRadius: "12px",
                minHeight: "46px",
                paddingLeft: "28px",
                boxShadow: "none",
                "&:hover": {
                  borderColor: "#2e4333",
                },
              }),

              input: (base) => ({
                ...base,
                color: "white",
              }),

              singleValue: (base) => ({
                ...base,
                color: "white",
              }),

              placeholder: (base) => ({
                ...base,
                color: "#9ca3af",
                fontSize: "14px",
              }),

              menu: (base) => ({
                ...base,
                backgroundColor: "#6c8072",
                borderRadius: "10px",
                overflow: "hidden",
                zIndex: 50,
              }),

              menuList: (base) => ({
                ...base,
                padding: "4px",
              }),

              option: (base, state) => ({
                ...base,
                backgroundColor: state.isFocused
                  ? "#6c8072"
                  : "#6c8072",
                color: "white",
                cursor: "pointer",
                fontSize: "14px",
                borderRadius: "6px",
              }),

              indicatorSeparator: () => ({
                display: "none",
              }),

              dropdownIndicator: (base) => ({
                ...base,
                color: "#9ca3af",
              }),

              clearIndicator: (base) => ({
                ...base,
                color: "#9ca3af",
                cursor: "pointer",
              }),

              loadingIndicator: (base) => ({
                ...base,
                color: "#6c8072",
              }),
            }}
          />

        </div>

        {search && (
          <button
            onClick={clearSearch}
            className="flex items-center gap-1 text-sm text-gray-300 hover:text-white duration-200"
          >
            <X size={18} className="ml-2 text-red-400"/>
            Clear search
          </button>
        )}

      </div>

      <div className="bg-card w-full max-w-full min-h-[30rem] h-auto mx-auto px-4 sm:px-6 text-white overflow-hidden rounded-2xl border hover:border-gray-300 border-gray-400 hover:scale-[1.005] duration-200">

        <div>
          <div className="flex items-center gap-2 mt-5">

            <FolderKanban
              size={28}
              className="text-hoverr"
            />

            <h2 className="font-semibold text-[18px]">
              Projects
            </h2>

            <span className="ml-auto text-sm text-gray-300">
              {totalProjects} Projects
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

            <FolderKanban
              size={35}
              className="text-gray-500"
            />

            <h3 className="font-semibold">
              {search ? "No Matching Projects" : "No Projects Yet"}
            </h3>

            <p className="text-gray-400 text-sm text-center">
              {search
                ? "Try searching for another project."
                : "Create your first project to see it here."}
            </p>

            {search && (
              <button
                onClick={clearSearch}
                className="text-blue-400 hover:text-blue-300 text-sm"
              >
                Clear search
              </button>
            )}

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
                              className="w-12 h-12 rounded-full border-2 border-gray-300 overflow-hidden bg-blue-500/20 flex items-center justify-center"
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

                      <Users
                        size={15}
                        className="text-gray-400"
                      />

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

        {!isLoading && !isError && totalProjects > 0 && (

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 py-5 border-t border-gray-500/30">

            <p className="text-xs text-gray-400">

              Showing{" "}

              <span className="text-white font-semibold">
                {page * PAGE_SIZE + 1}
              </span>

              {" "}to{" "}

              <span className="text-white font-semibold">
                {Math.min((page + 1) * PAGE_SIZE, totalProjects)}
              </span>

              {" "}of{" "}

              <span className="text-white font-semibold">
                {totalProjects}
              </span>

              {" "}projects

            </p>


            <div className="flex items-center gap-3">

              <button
                onClick={handlePreviousPage}
                disabled={page === 0 || isFetching}
                className="flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-500/40 text-sm text-gray-300 hover:bg-gray-700 disabled:opacity-40 disabled:cursor-not-allowed duration-200"
              >

                <ChevronLeft size={16} />

                Previous

              </button>


              <span className="text-sm text-gray-300 whitespace-nowrap">
                Page {page + 1} of {totalPages}
              </span>


              <button
                onClick={handleNextPage}
                disabled={page >= totalPages - 1 || isFetching}
                className="flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-500/40 text-sm text-gray-300 hover:bg-gray-700 disabled:opacity-40 disabled:cursor-not-allowed duration-200"
              >

                Next

                <ChevronRight size={16} />

              </button>

            </div>

          </div>

        )}

        {isFetching && !isLoading && (
          <p className="text-center text-xs text-gray-400 pb-3">
            Updating projects...
          </p>
        )}

      </div>

    </div>
  );
}

export default ProjectsList;
