
import { useQuery } from "@tanstack/react-query";
import { getProjects } from "../services/ProjectServices";

export const useProjects = (page, search) => {
  return useQuery({
    queryKey: ["projects", page, search],
    queryFn: () =>
      getProjects({
        page,
        search,
      }),
    placeholderData: (previousData) => previousData,
  });
};
