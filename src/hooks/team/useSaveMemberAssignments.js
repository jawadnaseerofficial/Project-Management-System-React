
import { useMutation, useQueryClient } from "@tanstack/react-query";
import api from "../../api/AxiosService";

const saveMemberAssignments = async ({
  memberId,
  projectIds,
  taskIds,
  previousProjectIds,
  previousTaskIds,
}) => {
  const projectsToRemove = previousProjectIds.filter(
    (id) => !projectIds.includes(id)
  );

  const projectsToAdd = projectIds.filter(
    (id) => !previousProjectIds.includes(id)
  );

  const tasksToRemove = previousTaskIds.filter(
    (id) => !taskIds.includes(id)
  );

  const tasksToAdd = taskIds.filter(
    (id) => !previousTaskIds.includes(id)
  );

  if (projectsToRemove.length > 0) {
    await api.delete("/rest/v1/project_members", {
      params: {
        member_id: `eq.${memberId}`,
        project_id: `in.(${projectsToRemove.join(",")})`,
      },
    });
  }

  if (projectsToAdd.length > 0) {
    await api.post(
      "/rest/v1/project_members",
      projectsToAdd.map((projectId) => ({
        member_id: memberId,
        project_id: projectId,
      }))
    );
  }

  if (tasksToRemove.length > 0) {
    await api.delete("/rest/v1/task_assignees", {
      params: {
        member_id: `eq.${memberId}`,
        task_id: `in.(${tasksToRemove.join(",")})`,
      },
    });
  }

  if (tasksToAdd.length > 0) {
    await api.post(
      "/rest/v1/task_assignees",
      tasksToAdd.map((taskId) => ({
        member_id: memberId,
        task_id: taskId,
      }))
    );
  }
};

export const useSaveMemberAssignments = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: saveMemberAssignments,
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["memberAssignments", variables.memberId],
      });

      queryClient.invalidateQueries({ queryKey: ["projects"] });
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
    },
  });
};
