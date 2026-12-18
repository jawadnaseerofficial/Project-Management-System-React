
import api from "../api/AxiosService";

export const getProjects = async () => {
  const { data } = await api.get("/rest/v1/projects", {
    params: {
      select:
        "*,project_members(id,member_id,team_members(id,name,role,image))",
      order: "created_at.desc",
    },
  });

  return data;
};

export const createProject = async ({ projectData, memberIds = [] }) => {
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
