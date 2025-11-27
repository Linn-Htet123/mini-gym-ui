"use client";

import { useQuery } from "@tanstack/react-query";
import { membersService } from "@/services/members.service";

export function useMemberList(params: {
  page: number;
  limit: number;
  search?: string;
}) {
  return useQuery({
    queryKey: ["members", params],
    queryFn: () => membersService.getAll(params),
  });
}
