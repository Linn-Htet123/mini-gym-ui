import {
  getLocalStorage,
  removeLocalStorage,
  setLocalStorage,
} from "@/lib/localstorage";
import { AuthState, User } from "@/types/auth.types";

export const authHelper = {
  setAuth: (token: string, user: User) => {
    if (typeof window !== "undefined") {
      setLocalStorage("token", token);
      setLocalStorage("user", JSON.stringify(user));
    }
  },

  getAuth: (): AuthState => {
    if (typeof window === "undefined") {
      return { user: null, token: null, isAuthenticated: false };
    }

    const token = getLocalStorage("token");
    const userStr = getLocalStorage("user");
    const user = userStr ? JSON.parse(userStr) : null;

    return {
      user,
      token,
      isAuthenticated: !!token && !!user,
    };
  },

  clearAuth: () => {
    if (typeof window !== "undefined") {
      removeLocalStorage("token");
      removeLocalStorage("user");
    }
  },

  isAdmin: (): boolean => {
    const { user } = authHelper.getAuth();
    return user?.role === "admin";
  },

  isMember: (): boolean => {
    const { user } = authHelper.getAuth();
    return user?.role === "member";
  },
};
