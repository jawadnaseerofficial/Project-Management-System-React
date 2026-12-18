
import api from "../api/AxiosService";

const PAGE_SIZE = 15;

export const getProjects = async ({ page = 0, search = "" }) => {
  const offset = page * PAGE_SIZE;

  const { data, headers } = await api.get("/rest/v1/projects", {
    params: {
      select:
        "*,project_members(id,member_id,team_members(id,name,role,image))",
      order: "created_at.desc",
      limit: PAGE_SIZE,
      offset,
      ...(search
        ? {
            name: `ilike.*${search}*`,
          }
        : {}),
    },

    headers: {
      Prefer: "count=exact",
    },
  });

  const contentRange = headers["content-range"];
  const total = contentRange
    ? Number(contentRange.split("/")[1])
    : 0;

  return {
    projects: data,
    total,
  };
};

export const searchProjects = async (searchText) => {
  if (!searchText?.trim()) return [];

  const { data } = await api.get("/rest/v1/projects", {
    params: {
      select: "id,name",
      name: `ilike.*${searchText.trim()}*`,
      order: "name.asc",
      limit: 10,
    },
  });

  return data;
};

export const createProject = async ({
  projectData,
  memberIds = [],
}) => {
  const { data: project } = await api.post(
    "/rest/v1/projects",
    projectData,
    {
      params: {
        select: "*",
      },
      headers: {
        Prefer: "return=representation",
      },
    }
  );

  const newProject = project[0];

  try {
    const assignments = memberIds.map((memberId) => ({
      project_id: newProject.id,
      member_id: memberId,
    }));

    if (assignments.length > 0) {
      await api.post(
        "/rest/v1/project_members",
        assignments,
        {
          headers: {
            Prefer: "return=minimal",
          },
        }
      );
    }

    return newProject;
  } catch (error) {
    await api.delete("/rest/v1/projects", {
      params: {
        id: `eq.${newProject.id}`,
      },
    });

    throw error;
  }
};
