import { useQuery } from "@tanstack/react-query";
import {
  getAllProjectsForKPI,
  getTasksForKPI,
} from "../services/kpiDetailsService";

export const useKPIDetails = (activeKPI) => {
  return useQuery({
    queryKey: ["kpiDetails", activeKPI],
    queryFn: async () => {
      if (activeKPI === "projects") {
        return getAllProjectsForKPI();
      }

      if (activeKPI === "totalTasks") {
        return getTasksForKPI();
      }

      if (activeKPI === "completed") {
        return getTasksForKPI("Completed");
      }

      if (activeKPI === "pending") {
        const [notStarted, inProgress] = await Promise.all([
          getTasksForKPI("Not Started"),
          getTasksForKPI("In Progress"),
        ]);

        return [...notStarted, ...inProgress];
      }

      if (activeKPI === "overdue") {
        const tasks = await getTasksForKPI();

        return tasks.filter(
          (task) =>
            task.due_date &&
            new Date(task.due_date) < new Date() &&
            task.status !== "Completed"
        );
      }

      return [];
    },
    enabled: Boolean(activeKPI),
  });
};