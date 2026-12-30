import api from "../api/AxiosService";

export const getAllProjectsForKPI = async () => {
  const { data } = await api.get("/rest/v1/projects", {
    params: {
      select: "*",
      order: "created_at.desc",
    },
  });

  return data;
};

export const getTasksForKPI = async (status = null) => {
  const { data } = await api.get("/rest/v1/tasks", {
    params: {
      select: "*,projects(name)",
      order: "created_at.desc",
      ...(status && { status: `eq.${status}` }),
    },
  });

  return data;
};