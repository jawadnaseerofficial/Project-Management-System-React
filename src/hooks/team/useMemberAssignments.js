
import { useQuery } from "@tanstack/react-query";
import api from "../../api/AxiosService";

const getMemberAssignments = async (memberId) => {
  const [
    projectsResponse,
    tasksResponse,
    projectAssignmentsResponse,
    taskAssignmentsResponse,
  ] = await Promise.all([
    api.get("/rest/v1/projects", {
      params: {
        select: "id,name",
        order: "name.asc",
      },
    }),
    api.get("/rest/v1/tasks", {
      params: {
        select: "id,title",
        order: "title.asc",
      },
    }),
    api.get("/rest/v1/project_members", {
      params: {
        select: "project_id",
        member_id: `eq.${memberId}`,
      },
    }),
    api.get("/rest/v1/task_assignees", {
      params: {
        select: "task_id",
        member_id: `eq.${memberId}`,
      },
    }),
  ]);

  return {
    projects: projectsResponse.data,
    tasks: tasksResponse.data,
    projectIds: projectAssignmentsResponse.data.map(
      (item) => item.project_id
    ),
    taskIds: taskAssignmentsResponse.data.map(
      (item) => item.task_id
    ),
  };
};

export const useMemberAssignments = (memberId, enabled = true) => {
  return useQuery({
    queryKey: ["memberAssignments", memberId],
    queryFn: () => getMemberAssignments(memberId),
    enabled: Boolean(memberId) && enabled,
  });
};
