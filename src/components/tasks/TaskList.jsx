
function TaskList({ tasks }) {
  return (
    <div className="bg-card border border-gray-500 rounded-xl shadow-sm mt-6 overflow-hidden">
      <div className="p-5 border-b border-gray-100">
        <h2 className="text-lg font-semibold text-gray-100">All Tasks</h2>
        <p className="text-sm text-gray-200 mt-1">
          Manage and track your project tasks.
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-card border-b text-gray-100 text-sm">
            <tr>
              <th className="px-5 py-4 font-medium text-gray-200">Task</th>
              <th className="px-5 py-4 font-medium">Assigned</th>
              <th className="px-5 py-4 font-medium">Priority</th>
              <th className="px-5 py-4 font-medium">Status</th>
              <th className="px-5 py-4 font-medium">Due Date</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100">
            {tasks.map((task) => (
              <tr key={task.id} className="hover:bg-hoverr transition">
                <td className="px-5 py-4">
                  <p className="font-medium text-gray-200">{task.title}</p>
                  <p className="text-xs text-gray-300 mt-1">
                    {task.description || "No description"}
                  </p>
                </td>

                <td className="px-5 py-4 text-sm text-gray-300">
                  {task.task_assignees?.length > 0
                    ? task.task_assignees
                        .map((assignment) => assignment.team_members?.name)
                        .filter(Boolean)
                        .join(", ")
                    : "Unassigned"}
                </td>

                <td className="px-5 py-4 text-gray-300">{task.priority}</td>

                <td className="px-5 py-4 text-gray-300">{task.status}</td>

                <td className="px-5 py-4 text-sm text-gray-300">
                  {task.due_date
                    ? new Date(task.due_date).toLocaleDateString()
                    : "No deadline"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {tasks.length === 0 && (
        <p className="text-center text-gray-400 py-8">No tasks available.</p>
      )}
    </div>
  );
}

export default TaskList;
