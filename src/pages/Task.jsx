import { useState } from "react";

import Navbar from "../components/Navbar";
import TaskHeader from "../components/tasks/TaskHeader";
import TaskStats from "../components/tasks/TaskStats";
import TaskFilters from "../components/tasks/TaskFilters";
import TaskList from "../components/tasks/TaskList";
import CreateTaskModal from "../components/tasks/CreateTaskModal";

import useDebounce from "../components/reusable/useDebounce";
import { useTasks } from "../hooks/tasks/useTasks";

function Task() {
  const [view, setView] = useState("list");

  const [search, setSearch] = useState("");

  const [status, setStatus] = useState("");
  const [priority, setPriority] = useState("");
  const [assignee, setAssignee] = useState("");

  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  const debouncedSearch = useDebounce(search, 500);

  const {
    data: tasks = [],
    isLoading,
    isError,
    error,
  } = useTasks(debouncedSearch);

  return (
    <>
      <Navbar />

      <div className="bg-main min-h-screen w-full">
        <div className="max-w-[1600px] mx-auto px-5 sm:px-8 py-8">
          <TaskHeader
            view={view}
            setView={setView}
            onCreateTask={() => setIsCreateModalOpen(true)}
          />

          {isCreateModalOpen && (
            <CreateTaskModal onClose={() => setIsCreateModalOpen(false)} />
          )}

          <TaskStats />

          <TaskFilters
            search={search}
            setSearch={setSearch}
            status={status}
            setStatus={setStatus}
            priority={priority}
            setPriority={setPriority}
            assignee={assignee}
            setAssignee={setAssignee}
          />

          <div className="mt-6">
            {isLoading && (
              <p className="text-gray-500 text-center py-8">Loading tasks...</p>
            )}

            {isError && (
              <p className="text-red-500 text-center py-8">
                {error?.message || "Something went wrong while fetching tasks."}
              </p>
            )}

            {!isLoading && !isError && tasks.length === 0 && (
              <div className="bg-card rounded-xl p-8 text-center border border-gray-500">
                <p className="text-gray-200 font-medium">No tasks found.</p>

                <p className="text-gray-300 text-sm mt-1">
                  Try another search or create a new task.
                </p>
              </div>
            )}

            {!isLoading && !isError && tasks.length > 0 && view === "list" && (
              <TaskList tasks={tasks} />
            )}
          </div>
        </div>
      </div>
    </>
  );
}

export default Task;
