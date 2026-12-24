import { useQuery } from "@tanstack/react-query";
import { getTasks } from "../../services/taskServices";

export const useTasks = ({
  page,
  search,
  status,
  priority,
  assignee,
}) => {
  return useQuery({
    queryKey: ["tasks", { page, search, status, priority, assignee }],
    queryFn: () =>
      getTasks({
        page,
        search,
        status,
        priority,
        assignee,
      }),
    placeholderData: (previousData) => previousData,
  });
};