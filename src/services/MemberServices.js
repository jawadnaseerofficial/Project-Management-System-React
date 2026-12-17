import api from "../api/AxiosService";

export const getMembers = async () => {
  try {
    const { data } = await api.get("/rest/v1/team_members", {
      params: {
        select: "*",
      },
    });

    console.log("Members:", data);

    return data;
  } catch (error) {
    console.log("Status:", error.response?.status);
    console.log("Supabase error:", error.response?.data);

    throw error;
  }
};