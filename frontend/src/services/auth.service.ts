import { CONFIG } from "@/constants/config.constant";
import { axiosInstance } from "@/lib/axios";

export const login = async (formData: { email: string; password: string }) => {
  const response = await fetch(`${CONFIG.SERVER_API}/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(formData),
  });
  if (!response.ok) {
    throw new Error("Unauthorized");
  }
  return response.json();
};

export const getCurrentUser = async () => {
  const response = await axiosInstance.get("/profile/me");
  return response.data.user;
};

export const logout = async () => {
  return await axiosInstance.post("/profile/logout");
};

export const refreshToken = async (token: string) => {
  const response = await fetch(`${CONFIG.SERVER_API}/auth/refresh`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      refreshToken: token,
    }),
  });
  if (!response.ok) {
    throw new Error("Unauthorized");
  }
  return response.json();
};
