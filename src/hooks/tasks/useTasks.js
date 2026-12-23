import { useQuery } from "@tanstack/react-query";
import { getTasks } from "../../services/taskServices";

export const useTasks = (search = "") => {
  return useQuery({
    queryKey: ["tasks", search],
    queryFn: () => getTasks(search),
  });
};
