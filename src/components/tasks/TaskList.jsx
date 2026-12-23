function TaskList({ tasks }) {
  return (
    <div className="bg-white border border-gray-100 rounded-xl shadow-sm mt-6 overflow-hidden">
      <div className="p-5 border-b border-gray-100">
        <h2 className="text-lg font-semibold text-gray-800">All Tasks</h2>
        <p className="text-sm text-gray-500 mt-1">
          Manage and track your project tasks.
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-gray-50 text-gray-500 text-sm">
            <tr>
              <th className="px-5 py-4 font-medium">Task</th>
              <th className="px-5 py-4 font-medium">Assignee</th>
              <th className="px-5 py-4 font-medium">Priority</th>
              <th className="px-5 py-4 font-medium">Status</th>
              <th className="px-5 py-4 font-medium">Due Date</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100">
            {tasks.map((task) => (
              <tr key={task.id} className="hover:bg-gray-50 transition">
                <td className="px-5 py-4">
                  <p className="font-medium text-gray-800">{task.title}</p>
                  <p className="text-xs text-gray-400 mt-1">
                    {task.description || "No description"}
                  </p>
                </td>

                <td className="px-5 py-4 text-sm text-gray-600">
                  {task.assigned_to || "Unassigned"}
                </td>

                <td className="px-5 py-4">{task.priority}</td>

                <td className="px-5 py-4">{task.status}</td>

                <td className="px-5 py-4 text-sm text-gray-600">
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
