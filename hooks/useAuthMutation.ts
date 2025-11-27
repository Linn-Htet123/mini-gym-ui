"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { authService } from "@/services/auth.services";
import { LoginCredentials, MemberRegistrationData } from "@/types/auth.types";
import { useAuth } from "./useAuth";
import { toast } from "sonner";

export function useLogin() {
  const router = useRouter();
  const { login: setAuth } = useAuth();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (credentials: LoginCredentials) =>
      authService.login(credentials),
    onSuccess: (response) => {
      if (response.statusCode === 201) {
        setAuth(response.data.access_token, response.data.user);
        queryClient.invalidateQueries({ queryKey: ["user"] });
        if (response.data.user.role === "admin") {
          router.push("/admin/dashboard");
        } else {
          router.push("/member/dashboard");
        }
      }
    },
    onError: () => {
      toast.error("Login failed");
    },
  });
}

export function useLogout() {
  const router = useRouter();
  const { logout: clearAuth } = useAuth();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      authService.logout();
    },
    onSuccess: () => {
      clearAuth();
      queryClient.clear();
      router.push("/login");
    },
    onError: () => {
      toast.error("Logout failed");
    },
  });
}

export function useMemberRegister() {
  const router = useRouter();

  return useMutation({
    mutationFn: (data: MemberRegistrationData) =>
      authService.registerMember(data),
    onSuccess: () => {
      router.push("/login");
    },
    onError: () => {
      toast.error("Member Registration Failed");
    },
  });
}
