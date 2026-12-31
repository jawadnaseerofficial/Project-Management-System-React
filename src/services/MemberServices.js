import api from "../api/AxiosService";

export const getMembers = async (search = "") => {
  try {
    const { data } = await api.get("/rest/v1/team_members", {
      params: {
        select: "*",
        ...(search.trim()
          ? {
              or: `(name.ilike.*${search.trim()}*,role.ilike.*${search.trim()}*)`,
            }
          : {}),
      },
    });

    return data;
  } catch (error) {
    console.log("Status:", error.response?.status);
    console.log("Supabase error:", error.response?.data);

    throw error;
  }
};

export const deleteMember = async (memberId) => {
  const response = await api.delete("/rest/v1/team_members", {
    params: {
      id: `eq.${memberId}`,
    },
  });

  return response.data;
};

export const createMember = async (memberData) => {
  const { data } = await api.post("/rest/v1/team_members", memberData);

  return data;
};

export const uploadMemberImage = async (file) => {
  const filePath = `${crypto.randomUUID()}-${file.name.replace(/\s+/g, "-")}`;

  await api.post(
    `/storage/v1/object/team-member-images/${encodeURIComponent(filePath)}`,
    file,
    {
      headers: {
        "Content-Type": file.type,
        "x-upsert": "false",
      },
    },
  );

  const API_URL = import.meta.env.VITE_API_URL;

  return `${API_URL.replace(/\/$/, "")}/storage/v1/object/public/team-member-images/${encodeURIComponent(filePath)}`;
};

export const updateMember = async ({ memberId, memberData }) => {
  const { data } = await api.patch("/rest/v1/team_members", memberData, {
    params: {
      id: `eq.${memberId}`,
    },
  });

  return data;
};

export const addMembersToProject = async ({ projectId, memberIds }) => {
  const { data: existingMembers } = await api.get("/rest/v1/project_members", {
    params: {
      select: "member_id",
      project_id: `eq.${projectId}`,
    },
  });

  const existingIds = existingMembers.map((member) => member.member_id);

  const newMembers = memberIds
    .filter((id) => !existingIds.includes(id))
    .map((memberId) => ({
      project_id: projectId,
      member_id: memberId,
    }));

  if (newMembers.length === 0) {
    return { added: 0 };
  }

  const { data } = await api.post("/rest/v1/project_members", newMembers, {
    headers: {
      Prefer: "return=representation",
    },
  });

  return {
    added: data?.length || newMembers.length,
  };
};
