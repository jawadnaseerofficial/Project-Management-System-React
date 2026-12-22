
import Navbar from "../components/Navbar";
import { useTasks } from "../hooks/tasks/useTasks";

function Task() {
  const {
    data: tasks,
    isLoading,
    isError,
    error,
  } = useTasks();

  if (isLoading) {
    return <h2>Loading tasks...</h2>;
  }

  if (isError) {
    return <h2>Error: {error.message}</h2>;
  }

  console.log("Tasks:", tasks);

  return (
    <>
      <Navbar />

      <div className="bg-main min-h-screen p-6">
        <h1 className="text-2xl font-bold">
          Task Management
        </h1>

        <p>Total Tasks: {tasks.length}</p>
      </div>
    </>
  );
}

export default Task;
