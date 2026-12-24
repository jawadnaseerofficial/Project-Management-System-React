import { useCallback, useState } from "react";

import Navbar from "../components/Navbar";
import TaskHeader from "../components/tasks/TaskHeader";
import TaskStats from "../components/tasks/TaskStats";
import TaskFilters from "../components/tasks/TaskFilters";
import TaskList from "../components/tasks/TaskList";
import KanbanBoard from "../components/tasks/KanbanBoard";
import CreateTaskModal from "../components/tasks/CreateTaskModal";
import EditTaskModal from "../components/tasks/EditTaskModal";
import DeleteTaskModal from "../components/tasks/DeleteTaskModal";
import TaskToast from "../components/tasks/TaskToast";

import useDebounce from "../components/reusable/useDebounce";
import { useTasks } from "../hooks/tasks/useTasks";
import { useDeleteTask } from "../hooks/tasks/useDeleteTask";
import { useUpdateTask } from "../hooks/tasks/useUpdateTask";

function Task() {
  const [view, setView] = useState("list");

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [priority, setPriority] = useState("");
  const [assignee, setAssignee] = useState("");

  const [page, setPage] = useState(1);

  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);
  const [taskToDelete, setTaskToDelete] = useState(null);
  const [toast, setToast] = useState(null);

  const debouncedSearch = useDebounce(search, 500);

  const {
    data: taskData,
    isLoading,
    isFetching,
    isError,
    error,
  } = useTasks({
    page,
    search: debouncedSearch,
    status,
    priority,
    assignee,
  });

  const tasks = taskData?.tasks || [];
  const totalCount = taskData?.totalCount || 0;
  const totalPages = Math.max(1, Math.ceil(totalCount / 10));

  const {
    mutate: deleteTask,
    isPending: isDeleting,
  } = useDeleteTask();

  const {
    mutate: updateTask,
    isPending: isUpdating,
  } = useUpdateTask();

  const handleSearchChange = (value) => {
    setSearch(value);
    setPage(1);
  };

  const handleStatusChange = (value) => {
    setStatus(value);
    setPage(1);
  };

  const handlePriorityChange = (value) => {
    setPriority(value);
    setPage(1);
  };

  const handleAssigneeChange = (value) => {
    setAssignee(value);
    setPage(1);
  };

  const closeToast = useCallback(() => {
    setToast(null);
  }, []);

  const handleDelete = () => {
    deleteTask(taskToDelete.id, {
      onSuccess: () => {
        setTaskToDelete(null);
        setToast({
          message: "Task deleted successfully!",
          type: "success",
        });
      },
      onError: (error) => {
        setTaskToDelete(null);
        setToast({
          message:
            error?.response?.data?.message || "Unable to delete task.",
          type: "error",
        });
      },
    });
  };

  const handleTaskStatusChange = (task, newStatus) => {
    updateTask(
      {
        taskId: task.id,
        taskData: {
          status: newStatus,
        },
      },
      {
        onSuccess: () => {
          setToast({
            message: `Task moved to ${newStatus}!`,
            type: "success",
          });
        },
        onError: (error) => {
          setToast({
            message:
              error?.response?.data?.message ||
              "Unable to update task status.",
            type: "error",
          });
        },
      }
    );
  };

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
            <CreateTaskModal
              onClose={() => setIsCreateModalOpen(false)}
            />
          )}

          {selectedTask && (
            <EditTaskModal
              key={selectedTask.id}
              task={selectedTask}
              onClose={() => setSelectedTask(null)}
            />
          )}

          {taskToDelete && (
            <DeleteTaskModal
              task={taskToDelete}
              onClose={() => setTaskToDelete(null)}
              onConfirm={handleDelete}
              isPending={isDeleting}
            />
          )}

          {toast && (
            <TaskToast
              message={toast.message}
              type={toast.type}
              onClose={closeToast}
            />
          )}

          <TaskStats />

          <TaskFilters
            search={search}
            setSearch={handleSearchChange}
            status={status}
            setStatus={handleStatusChange}
            priority={priority}
            setPriority={handlePriorityChange}
            assignee={assignee}
            setAssignee={handleAssigneeChange}
          />

          <div className="mt-6">
            {isLoading && (
              <p className="text-gray-500 text-center py-8">
                Loading tasks...
              </p>
            )}

            {isError && (
              <p className="text-red-500 text-center py-8">
                {error?.response?.data?.message ||
                  error?.message ||
                  "Something went wrong while fetching tasks."}
              </p>
            )}

            {!isLoading && !isError && tasks.length === 0 && (
              <div className="bg-card rounded-xl p-8 text-center border border-gray-500">
                <p className="text-gray-200 font-medium">
                  No tasks found.
                </p>
                <p className="text-gray-300 text-sm mt-1">
                  Try another search or change your filters.
                </p>
              </div>
            )}

            {!isLoading &&
              !isError &&
              tasks.length > 0 &&
              view === "list" && (
                <TaskList
                  tasks={tasks}
                  onEdit={setSelectedTask}
                  onDelete={setTaskToDelete}
                />
              )}

            {!isLoading &&
              !isError &&
              tasks.length > 0 &&
              view === "kanban" && (
                <KanbanBoard
                  tasks={tasks}
                  onStatusChange={handleTaskStatusChange}
                  isUpdating={isUpdating}
                />
              )}

            {!isLoading && !isError && totalCount > 0 && (
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-6 bg-card border border-gray-500 rounded-xl p-4">
                <p className="text-gray-300 text-sm">
                  Showing {(page - 1) * 10 + 1}–
                  {Math.min(page * 10, totalCount)} of {totalCount} tasks
                </p>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setPage((current) => current - 1)}
                    disabled={page === 1 || isFetching}
                    className="px-4 py-2 rounded-lg border border-gray-500 text-gray-200 text-sm disabled:opacity-40 disabled:cursor-not-allowed hover:bg-hoverr"
                  >
                    Previous
                  </button>

                  <span className="text-gray-200 text-sm">
                    Page {page} of {totalPages}
                  </span>

                  <button
                    onClick={() => setPage((current) => current + 1)}
                    disabled={page >= totalPages || isFetching}
                    className="px-4 py-2 rounded-lg border border-gray-500 text-gray-200 text-sm disabled:opacity-40 disabled:cursor-not-allowed hover:bg-hoverr"
                  >
                    Next
                  </button>
                </div>
              </div>
            )}

            {isFetching && !isLoading && (
              <p className="text-gray-400 text-sm text-center mt-3">
                Updating tasks...
              </p>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

export default Task;