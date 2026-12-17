
import api from "./AxiosService";

export const signUp = async (email, password, userData) => {
  const { data } = await api.post("/auth/v1/signup", {
    email,
    password,
    data: userData,
  });

  if (data.access_token && data.refresh_token) {
    localStorage.setItem("access_token", data.access_token);
    localStorage.setItem("refresh_token", data.refresh_token);
  }

  return data;
};

export const login = async (email, password) => {
  const { data } = await api.post(
    "/auth/v1/token?grant_type=password",
    {
      email,
      password,
    }
  );

  localStorage.setItem("access_token", data.access_token);
  localStorage.setItem("refresh_token", data.refresh_token);

  return data;
};

export const getCurrentUser = async () => {
  const { data } = await api.get("/auth/v1/user");

  return data;
};

export const refreshAccessToken = async () => {
  const refreshToken = localStorage.getItem("refresh_token");

  if (!refreshToken) {
    throw new Error("Refresh token not found");
  }

  const { data } = await api.post(
    "/auth/v1/token?grant_type=refresh_token",
    {
      refresh_token: refreshToken,
    }
  );

  localStorage.setItem("access_token", data.access_token);
  localStorage.setItem("refresh_token", data.refresh_token);

  return data;
};

export const logout = async () => {
  try {
    await api.post("/auth/v1/logout");
  } finally {
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
  }
};
