import { useMutation, useQueryClient } from "@tanstack/react-query";
import api from "../../api/AxiosService";

const deleteTask = async (taskId) => {
  await api.delete(`/rest/v1/tasks?id=eq.${taskId}`);
  return taskId;
};

export const useDeleteTask = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteTask,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
      queryClient.invalidateQueries({ queryKey: ["taskStats"] });
    },
  });
};