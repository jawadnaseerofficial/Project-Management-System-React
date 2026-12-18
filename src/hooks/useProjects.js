
import {
  useQuery,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

import {
  getProjects,
  createProject,
} from "../services/ProjectServices";

const PAGE_SIZE = 15;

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

export const useCreateProject = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createProject,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["projects"],
      });
    },
  });
};
