import { useQuery } from "@tanstack/react-query";
import { getProjects } from "../../services/taskServices";

export const useProjects = () => {
  return useQuery({
    queryKey: ["projects"],
    queryFn: getProjects,
  });
};