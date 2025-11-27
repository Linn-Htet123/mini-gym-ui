/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import {
  createContext,
  useEffect,
  useState,
  ReactNode,
  useContext,
} from "react";
import { User, AuthState } from "@/types/auth.types";
import { authHelper } from "@/helper/auth.helper";

interface AuthContextType extends AuthState {
  login: (token: string, user: User) => void;
  logout: () => void;
  isAdmin: boolean;
  isMember: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [authState, setAuthState] = useState<AuthState>({
    user: null,
    token: null,
    isAuthenticated: false,
  });

  useEffect(() => {
    const auth = authHelper.getAuth();
    setAuthState(auth);
  }, []);

  const login = (token: string, user: User) => {
    authHelper.setAuth(token, user);
    setAuthState({
      user,
      token,
      isAuthenticated: true,
    });
  };

  const logout = () => {
    authHelper.clearAuth();
    setAuthState({
      user: null,
      token: null,
      isAuthenticated: false,
    });
    window.location.href = "/login";
  };

  const value: AuthContextType = {
    ...authState,
    login,
    logout,
    isAdmin: authState.user?.role === "admin",
    isMember: authState.user?.role === "member",
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}
