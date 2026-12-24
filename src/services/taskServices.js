import api from "../api/AxiosService";

export const getTasks = async ({
  page = 1,
  search = "",
  status = "",
  priority = "",
  assignee = "",
}) => {
  const start = (page - 1) * 10;
  const end = start + 9;

  const select = assignee
    ? "*,projects(name),task_assignees(member_id,team_members(id,name)),matching_assignees:task_assignees!inner(member_id)"
    : "*,projects(name),task_assignees(member_id,team_members(id,name))";

  const params = {
    select,
    order: "created_at.desc",
    limit: 10,
    offset: start,
    ...(search && {
      title: `ilike.%${search}%`,
    }),
    ...(status && {
      status: `eq.${status}`,
    }),
    ...(priority && {
      priority: `eq.${priority}`,
    }),
    ...(assignee && {
      "matching_assignees.member_id": `eq.${assignee}`,
    }),
  };

  const response = await api.get("/rest/v1/tasks", {
    params,
    headers: {
      Prefer: "count=exact",
      "Range-Unit": "items",
      Range: `${start}-${end}`,
    },
  });

  const contentRange = response.headers["content-range"];
  const totalCount = contentRange
    ? Number(contentRange.split("/")[1])
    : response.data.length;

  return {
    tasks: response.data,
    totalCount: Number.isNaN(totalCount) ? response.data.length : totalCount,
  };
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