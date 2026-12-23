
import api from "../api/AxiosService";

export const getTasks = async (search = "") => {
  const response = await api.get("/rest/v1/tasks", {
    params: {
      select:
        "*,task_assignees(member_id,team_members(id,name))",
      order: "created_at.desc",
      ...(search && {
        title: `ilike.%${search}%`,
      }),
    },
  });

  return response.data;
};

export const getProjects = async () => {
  const response = await api.get("/rest/v1/projects", {
    params: {
      select: "*",
    },
  });

  return response.data;
};

export const getTeamMembers = async () => {
  const response = await api.get("/rest/v1/team_members", {
    params: {
      select: "*",
    },
  });

  return response.data;
};
