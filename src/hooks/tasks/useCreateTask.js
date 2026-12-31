import { useMutation, useQueryClient } from "@tanstack/react-query";
import api from "../../api/AxiosService";

const createTask = async (taskData) => {
  const { assigned_to = [], custom_assignees = [], ...task } = taskData;

  const response = await api.post(
    "/rest/v1/tasks",
    {
      ...task,
      custom_assignees,
    },
    {
      headers: {
        Prefer: "return=representation",
      },
    },
  );

  const createdTask = response.data[0];

  if (assigned_to.length > 0) {
    await api.post(
      "/rest/v1/task_assignees",
      assigned_to.map((memberId) => ({
        task_id: createdTask.id,
        member_id: memberId,
      })),
    );
  }

  return createdTask;
};

export const useCreateTask = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createTask,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
      queryClient.invalidateQueries({ queryKey: ["taskStats"] });
    },
  });
};
