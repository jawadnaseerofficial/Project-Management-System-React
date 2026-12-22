
import api from "../api/AxiosService";

export const getTasks = async () => {
  const response = await api.get("/rest/v1/tasks", {
    params: {
      select: "*",
      order: "created_at.desc",
    },
  });

  return response.data;
};
