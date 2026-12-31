
import { useState, useRef, useEffect, useCallback } from "react";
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
  Trash2,
  Menu,
} from "lucide-react";

import { useProjects } from "../../hooks/useProjects";
import { useDeleteProject } from "../../hooks/useDeleteProject";
import { searchProjects } from "../../services/ProjectServices";
import ViewProjectModal from "./ViewProjectModal";
import EditProjectForm from "./EditProjectForm";
import AddProjectMembersModal from "./AddProjectMembersModal";
import Toast from "./Toast";

const PAGE_SIZE = 15;

const gridColumns =
  "grid grid-cols-[minmax(220px,2fr)_minmax(130px,1fr)_minmax(130px,1fr)_minmax(120px,1fr)_minmax(110px,1fr)_48px] items-center gap-4";

function ProjectsList() {
  const [page, setPage] = useState(0);
  const [search, setSearch] = useState("");
  const [activeProject, setActiveProject] = useState(null);
  const [modalType, setModalType] = useState("");
  const [openActionId, setOpenActionId] = useState(null);
  const [showAddMembers, setShowAddMembers] = useState(false);
  const [toast, setToast] = useState(null);

  const searchTimer = useRef(null);
  const pendingSearch = useRef(null);
  const actionMenuRef = useRef(null);

  const { data, isLoading, isFetching, isError, error } = useProjects(
    page,
    search
  );

  const deleteProject = useDeleteProject();

  const projects = data?.projects || [];
  const totalProjects = data?.total || 0;
  const totalPages = Math.max(1, Math.ceil(totalProjects / PAGE_SIZE));

  const showToast = useCallback((message, type = "success") => {
    setToast({ message, type });
  }, []);

  const closeToast = useCallback(() => {
    setToast(null);
  }, []);

  useEffect(() => {
    return () => {
      clearTimeout(searchTimer.current);
      pendingSearch.current?.([]);
    };
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        actionMenuRef.current &&
        !actionMenuRef.current.contains(event.target)
      ) {
        setOpenActionId(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const formatDate = (date) => {
    if (!date) return "Not specified";

    return new Date(`${date}T00:00:00`).toLocaleDateString("en-US", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const loadProjectOptions = (inputValue) => {
    clearTimeout(searchTimer.current);
    pendingSearch.current?.([]);

    if (!inputValue.trim()) {
      pendingSearch.current = null;
      return Promise.resolve([]);
    }

    return new Promise((resolve) => {
      pendingSearch.current = resolve;

      searchTimer.current = setTimeout(async () => {
        try {
          const results = await searchProjects(inputValue);

          resolve(
            results.map((project) => ({
              value: project.name,
              label: project.name,
              id: project.id,
            }))
          );
        } catch {
          resolve([]);
        }

        if (pendingSearch.current === resolve) {
          pendingSearch.current = null;
        }
      }, 1000);
    });
  };

  const handleSearchChange = (selectedOption) => {
    setPage(0);
    setSearch(selectedOption?.value || "");
  };

  const clearSearch = () => {
    setSearch("");
    setPage(0);
  };

  const handleAction = (action, project) => {
    setOpenActionId(null);
    setActiveProject(project);

    if (action === "view") {
      setModalType("view");
    }

    if (action === "edit") {
      setModalType("edit");
    }

    if (action === "delete") {
      setModalType("delete");
    }

    if (action === "addMembers") {
      setShowAddMembers(true);
    }
  };

  const handleRowClick = (project) => {
    handleAction("view", project);
  };

  const closeModal = () => {
    setModalType("");
    setActiveProject(null);
  };

  const closeAddMembersModal = () => {
    setShowAddMembers(false);
    setActiveProject(null);
  };

  const handleDelete = async () => {
    if (!activeProject) return;

    try {
      await deleteProject.mutateAsync(activeProject.id);

      if (projects.length === 1 && page > 0) {
        setPage((previousPage) => previousPage - 1);
      }

      const deletedName = activeProject.name;
      closeModal();
      showToast(`${deletedName} deleted successfully.`);
    } catch (error) {
      showToast(
        error.response?.data?.message ||
          error.message ||
          "Project deletion failed.",
        "error"
      );
    }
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
    <div className="w-full">
      <div className="flex flex-col sm:flex-row items-center gap-3 pb-8">
        <div className="w-full sm:max-w-md relative">
          <div className="absolute left-3 top-1/2 -translate-y-1/2 z-10 text-gray-200">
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
                backgroundColor: "var(--color-card, #ffffff)",
                borderColor: state.isFocused ? "#2d4a31" : "#4b5563",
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
                color: "#ffffff",
              }),
              singleValue: (base) => ({
                ...base,
                color: "#ffffff",
              }),
              placeholder: (base) => ({
                ...base,
                color: "#ffffff",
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
                backgroundColor: state.isFocused ? "#526b58" : "#6c8072",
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
                color: "#ffffff",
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
            <X size={18} className="text-red-400" />
            Clear search
          </button>
        )}
      </div>

      <div className="bg-card w-full min-h-[30rem] h-auto mx-auto px-4 sm:px-6 text-white overflow-hidden rounded-2xl border hover:border-gray-300 border-gray-400 hover:scale-[1.005] duration-200">
        <div>
          <div className="flex items-center gap-2 mt-5">
            <FolderKanban size={28} className="text-hoverr" />
            <h2 className="font-semibold text-[18px]">Projects</h2>

            <span className="ml-auto text-sm text-gray-300">
              {totalProjects} Projects
            </span>
          </div>

          <div className="border-b border-gray-300/40 w-full py-3" />
        </div>

        {isLoading ? (
          <div className="w-full min-h-[350px] flex flex-col items-center justify-center gap-4">
            <div className="w-10 h-10 border-4 border-gray-500/30 border-t-blue-500 rounded-full animate-spin" />
            <p className="text-sm text-gray-300">Loading projects...</p>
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
          <div className="w-full mt-4 pb-4 overflow-x-auto">
            <div className="min-w-[1050px]">
              <div
                className={`${gridColumns} px-2 py-3 border-b border-white/20 text-[11px] uppercase tracking-wider font-semibold text-gray-400`}
              >
                <div>Name</div>
                <div className="text-center">Start Date</div>
                <div className="text-center">End Date</div>
                <div className="text-center">Status</div>
                <div className="text-center">Members</div>
                <div className="text-center">Actions</div>
              </div>

              {projects.map((project) => {
                const members = project.project_members || [];

                const assignedMembers = members
                  .map((assignment) => assignment.team_members)
                  .filter(Boolean);

                return (
                  <div
                    key={project.id}
                    onClick={() => handleRowClick(project)}
                    className={`${gridColumns} min-h-[76px] px-2 py-3 rounded-sm hover:bg-[hsl(137.8_8.7%_61.4%)] duration-200 border-b border-white/10 cursor-pointer`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="shrink-0">
                        {assignedMembers.length > 0 ? (
                          <div className="flex items-center -space-x-3">
                            {assignedMembers.slice(0, 3).map((member) => (
                              <div
                                key={member.id}
                                title={member.name}
                                className="w-10 h-10 rounded-full border-2 border-gray-300 overflow-hidden bg-blue-500/20 flex items-center justify-center"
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
                              <div className="w-10 h-10 rounded-full border-2 border-gray-900 bg-gray-700 flex items-center justify-center text-xs font-semibold text-white">
                                +{assignedMembers.length - 3}
                              </div>
                            )}
                          </div>
                        ) : (
                          <div className="w-10 h-10 rounded-full bg-blue-500/15 text-blue-400 flex items-center justify-center">
                            <FolderKanban size={22} />
                          </div>
                        )}
                      </div>

                      <div className="min-w-0">
                        <h2 className="text-[14px] font-bold truncate">
                          {project.name}
                        </h2>
                      </div>
                    </div>

                    <div className="flex items-center justify-center gap-2 text-[12px] text-gray-300 whitespace-nowrap">
                      <CalendarDays size={15} />
                      <span>{formatDate(project.start_date)}</span>
                    </div>

                    <div className="flex items-center justify-center gap-2 text-[12px] text-gray-300 whitespace-nowrap">
                      <CalendarClock size={15} />
                      <span>{formatDate(project.deadline)}</span>
                    </div>

                    <div className="flex items-center justify-center gap-2 min-w-0">
                      {project.status === "Completed" ? (
                        <CircleCheck
                          size={16}
                          className="text-emerald-400 shrink-0"
                        />
                      ) : (
                        <Clock3
                          size={16}
                          className="text-blue-400 shrink-0"
                        />
                      )}

                      <span className="text-[12px] font-semibold whitespace-nowrap">
                        {project.status}
                      </span>
                    </div>

                    <div className="flex items-center justify-center gap-2">
                      <Users size={15} className="text-gray-400 shrink-0" />

                      <span className="text-[12px] text-gray-300 whitespace-nowrap">
                        {members.length} Members
                      </span>
                    </div>

                    <div
                      ref={openActionId === project.id ? actionMenuRef : null}
                      onClick={(event) => event.stopPropagation()}
                      className="relative flex items-center justify-center"
                    >
                      <button
                        type="button"
                        onClick={() =>
                          setOpenActionId((current) =>
                            current === project.id ? null : project.id
                          )
                        }
                        aria-label="Project actions"
                        aria-expanded={openActionId === project.id}
                        className="p-2 rounded-lg text-gray-200 hover:bg-hoverr duration-200"
                      >
                        <Menu size={22} />
                      </button>

                      {openActionId === project.id && (
                        <div className="absolute right-0 top-full mt-2 z-[60] w-36 rounded-lg bg-white text-black shadow-xl border border-gray-200 overflow-hidden">
                          <button
                            type="button"
                            onClick={() => handleAction("view", project)}
                            className="w-full text-left px-4 py-2.5 text-sm hover:bg-hoverr duration-150"
                          >
                            View
                          </button>

                          <button
                            type="button"
                            onClick={() => handleAction("edit", project)}
                            className="w-full text-left px-4 py-2.5 text-sm hover:bg-hoverr duration-150"
                          >
                            Edit
                          </button>

                          <button
                            type="button"
                            onClick={() => handleAction("addMembers", project)}
                            className="w-full flex items-center gap-2 text-left px-4 py-2.5 text-sm hover:bg-hoverr duration-150"
                          >
                            Add Members
                          </button>

                          <button
                            type="button"
                            onClick={() => handleAction("delete", project)}
                            className="w-full text-left px-4 py-2.5 text-sm hover:bg-hoverr duration-150"
                          >
                            Delete
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {!isLoading && !isError && totalProjects > 0 && (
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 py-5 border-t border-gray-500/30">
            <p className="text-xs text-gray-400">
              Showing{" "}
              <span className="text-white font-semibold">
                {page * PAGE_SIZE + 1}
              </span>{" "}
              to{" "}
              <span className="text-white font-semibold">
                {Math.min((page + 1) * PAGE_SIZE, totalProjects)}
              </span>{" "}
              of{" "}
              <span className="text-white font-semibold">
                {totalProjects}
              </span>{" "}
              projects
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

      {modalType === "view" && (
        <ViewProjectModal
          project={activeProject}
          onClose={closeModal}
          onEdit={() => setModalType("edit")}
        />
      )}

      {modalType === "edit" && activeProject && (
        <EditProjectForm
          project={activeProject}
          onClose={closeModal}
        />
      )}

      {modalType === "delete" && activeProject && (
        <div className="fixed inset-0 z-[70] bg-black/60 flex items-center justify-center p-4">
          <div className="bg-card text-white w-full max-w-md rounded-xl border border-gray-600 shadow-xl p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-red-500/15 text-red-400 flex items-center justify-center">
                <Trash2 size={20} />
              </div>

              <h2 className="text-xl font-bold">Delete Project</h2>
            </div>

            <p className="text-sm text-gray-300 leading-6">
              Are you sure you want to delete{" "}
              <span className="font-semibold text-white">
                {activeProject.name}
              </span>
              ? This action cannot be undone.
            </p>

            {deleteProject.isError && (
              <p className="text-red-400 text-sm mt-3">
                {deleteProject.error?.response?.data?.message ||
                  deleteProject.error?.message ||
                  "Unable to delete this project."}
              </p>
            )}

            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={closeModal}
                disabled={deleteProject.isPending}
                className="px-4 py-2 rounded-lg bg-gray-600 hover:bg-gray-700 text-sm disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                onClick={handleDelete}
                disabled={deleteProject.isPending}
                className="px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-sm disabled:opacity-50"
              >
                {deleteProject.isPending ? "Deleting..." : "Delete Project"}
              </button>
            </div>
          </div>
        </div>
      )}

      {showAddMembers && activeProject && (
        <AddProjectMembersModal
          project={activeProject}
          onClose={closeAddMembersModal}
          onNotify={showToast}
        />
      )}

      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={closeToast}
        />
      )}
    </div>
  );
}

export default ProjectsList;
