
import SearchInput from "../reusable/SearchInput";
import { Filter } from "lucide-react";

function TaskFilters({
  search,
  setSearch,
  status,
  setStatus,
  priority,
  setPriority,
  assignee,
  setAssignee,
}) {
  return (
    <div className="bg-white border border-gray-100 rounded-xl p-4 mt-6 shadow-sm">

      <div className="flex items-center gap-2 mb-4">
        <Filter size={18} className="text-purple-600" />

        <h2 className="font-semibold text-gray-800">
          Search & Filters
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">

        <SearchInput
          value={search}
          onChange={setSearch}
          placeholder="Search tasks..."
        />

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="border border-gray-200 rounded-lg px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-purple-500"
        >
          <option value="">All Statuses</option>
          <option value="To Do">To Do</option>
          <option value="In Progress">In Progress</option>
          <option value="Completed">Completed</option>
        </select>

        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
          className="border border-gray-200 rounded-lg px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-purple-500"
        >
          <option value="">All Priorities</option>
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
        </select>

        <select
          value={assignee}
          onChange={(e) => setAssignee(e.target.value)}
          className="border border-gray-200 rounded-lg px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-purple-500"
        >
          <option value="">All Members</option>
        </select>

      </div>
    </div>
  );
}

export default TaskFilters;
