
import { useQuery } from "@tanstack/react-query";
import { getTasks } from "../../services/taskServices";

export const useTasks = () => {
  return useQuery({
    queryKey: ["tasks"],
    queryFn: getTasks,
  });
};
