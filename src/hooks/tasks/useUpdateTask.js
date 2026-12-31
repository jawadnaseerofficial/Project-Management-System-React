import { useMutation, useQueryClient } from "@tanstack/react-query";
import api from "../../api/AxiosService";

const updateTask = async ({ taskId, taskData }) => {
  const hasAssignments = Object.prototype.hasOwnProperty.call(
    taskData,
    "assigned_to",
  );

  const { assigned_to = [], custom_assignees, ...task } = taskData;

  await api.patch(`/rest/v1/tasks?id=eq.${taskId}`, {
    ...task,
    ...(custom_assignees !== undefined && {
      custom_assignees,
    }),
  });

  if (hasAssignments) {
    await api.delete(`/rest/v1/task_assignees?task_id=eq.${taskId}`);

    if (assigned_to.length > 0) {
      await api.post(
        "/rest/v1/task_assignees",
        assigned_to.map((memberId) => ({
          task_id: taskId,
          member_id: memberId,
        })),
      );
    }
  }

  return taskId;
};

export const useUpdateTask = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateTask,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
      queryClient.invalidateQueries({ queryKey: ["taskStats"] });
    },
  });
};
