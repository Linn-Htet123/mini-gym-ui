import { authHelper } from "@/helper/auth.helper";
import { api } from "@/lib/axios";
import {
  LoginCredentials,
  LoginResponse,
  MemberRegistrationData,
  MemberRegistrationResponse,
} from "@/types/auth.types";

export const authService = {
  login: async (credentials: LoginCredentials) => {
    const response = await api.post<LoginResponse>("/auth/login", credentials);
    return response.data;
  },

  registerMember: async (data: MemberRegistrationData) => {
    const response = await api.post<MemberRegistrationResponse>(
      "/members/create",
      data
    );
    return response.data;
  },

  logout: () => {
    authHelper.clearAuth();
    window.location.href = "/login";
  },

  getCurrentUser: () => {
    return authHelper.getAuth().user;
  },

  isAuthenticated: () => {
    return authHelper.getAuth().isAuthenticated;
  },
};
