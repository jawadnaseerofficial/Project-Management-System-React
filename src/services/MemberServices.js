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
