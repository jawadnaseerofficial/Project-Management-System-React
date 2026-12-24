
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
  const total = contentRange ? Number(contentRange.split("/")[1]) : 0;

  return {
    projects: data,
    total: Number.isNaN(total) ? 0 : total,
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
  const { data } = await api.post("/rest/v1/projects", projectData, {
    params: {
      select: "*",
    },
    headers: {
      Prefer: "return=representation",
    },
  });

  const newProject = data[0];

  try {
    if (memberIds.length > 0) {
      await api.post(
        "/rest/v1/project_members",
        memberIds.map((memberId) => ({
          project_id: newProject.id,
          member_id: memberId,
        })),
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

export const updateProject = async ({
  projectId,
  projectData,
  memberIds = [],
}) => {
  const { data } = await api.patch(
    `/rest/v1/projects?id=eq.${projectId}`,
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

  await api.delete("/rest/v1/project_members", {
    params: {
      project_id: `eq.${projectId}`,
    },
  });

  if (memberIds.length > 0) {
    await api.post(
      "/rest/v1/project_members",
      memberIds.map((memberId) => ({
        project_id: projectId,
        member_id: memberId,
      })),
      {
        headers: {
          Prefer: "return=minimal",
        },
      }
    );
  }

  return data[0];
};

export const deleteProject = async (projectId) => {
  await api.delete("/rest/v1/projects", {
    params: {
      id: `eq.${projectId}`,
    },
  });

  return projectId;
};
