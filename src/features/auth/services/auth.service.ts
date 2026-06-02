// frontend/src/features/auth/services/auth.service.ts
import api from "@/lib/axios";
import type { UserProfile } from "@/types/user.types";

interface AuthResponse {
  user: UserProfile;
}

interface MessageResponse {
  message: string;
}

export const login = async (
  email: string,
  password: string,
): Promise<AuthResponse> => {
  const { data } = await api.post<AuthResponse>("/auth/login", {
    email,
    password,
  });
  return data;
};

export const register = async (
  name: string,
  email: string,
  password: string,
): Promise<AuthResponse> => {
  const { data } = await api.post<AuthResponse>("/auth/register", {
    name,
    email,
    password,
  });
  return data;
};

export const logout = async (): Promise<MessageResponse> => {
  const { data } = await api.post<MessageResponse>("/auth/logout");
  return data;
};

export const refreshToken = async (): Promise<void> => {
  await api.post("/auth/refresh");
};

export const forgotPassword = async (
  email: string,
): Promise<MessageResponse> => {
  const { data } = await api.post<MessageResponse>("/auth/forgot-password", {
    email,
  });
  return data;
};

export const resetPassword = async (
  token: string,
  password: string,
): Promise<MessageResponse> => {
  const { data } = await api.post<MessageResponse>("/auth/reset-password", {
    token,
    password,
  });
  return data;
};

export const getCurrentUser = async (): Promise<UserProfile> => {
  const { data } = await api.get<UserProfile>("/users/me");
  return data;
};
