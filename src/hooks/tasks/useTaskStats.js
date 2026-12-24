import { useQuery } from "@tanstack/react-query";
import { getTaskStats } from "../../services/taskServices";

export const useTaskStats = () => {
  return useQuery({
    queryKey: ["taskStats"],
    queryFn: getTaskStats,
  });
};