"use client";

import { useState } from "react";
import { useMemberList } from "@/hooks/useMembers";

import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@/components/ui/table";

export default function AdminMembersPage() {
  const [page, setPage] = useState(1);
  const limit = 10;
  const [search, setSearch] = useState("");

  const { data, isLoading } = useMemberList({ page, limit, search });

  const members = data?.data || [];
  const totalPages = data?.totalPages || 1;

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <Input
          placeholder="Search member..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-64"
        />
      </div>

      <div className="border rounded-lg">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Member</TableHead>
              <TableHead>Phone</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Subscription</TableHead>
              <TableHead>Due Date</TableHead>
              <TableHead>Days Left</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {isLoading ? (
              <TableRow>
                <TableCell colSpan={6} className="text-center py-6">
                  Loading...
                </TableCell>
              </TableRow>
            ) : members.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="text-center py-6">
                  No members found
                </TableCell>
              </TableRow>
            ) : (
              members.map((m: any) => (
                <TableRow key={m.id}>
                  <TableCell className="font-medium">{m.name}</TableCell>
                  <TableCell>{m.phone}</TableCell>
                  <TableCell>{m.email}</TableCell>

                  {/* SUBSCRIPTIONS LIST */}
                  <TableCell>
                    {m.subscriptions && m.subscriptions.length > 0 ? (
                      <div className="space-y-1">
                        {m.subscriptions.map((sub: any) => (
                          <div key={sub.id}>
                            <Badge
                              className={
                                sub.status === "active"
                                  ? "bg-green-600 text-white"
                                  : "bg-gray-300 text-black"
                              }
                            >
                              {sub.packageTitle}
                            </Badge>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <Badge className="bg-gray-300 text-black">No Plan</Badge>
                    )}
                  </TableCell>

                  <TableCell>
                    {m.subscriptions && m.subscriptions.length > 0 ? (
                      <div className="space-y-1">
                        {m.subscriptions.map((sub: any) => (
                          <div key={sub.id}>
                            {new Date(sub.endDate).toLocaleDateString()}
                          </div>
                        ))}
                      </div>
                    ) : (
                      "-"
                    )}
                  </TableCell>

                  <TableCell>
                    {m.subscriptions && m.subscriptions.length > 0 ? (
                      <div className="space-y-1">
                        {m.subscriptions.map((sub: any) => (
                          <div key={sub.id}>{sub.daysRemaining}</div>
                        ))}
                      </div>
                    ) : (
                      "-"
                    )}
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      <div className="flex items-center justify-between">
        <Button
          variant="outline"
          disabled={page === 1}
          onClick={() => setPage((p) => p - 1)}
        >
          Previous
        </Button>

        <span className="text-sm">
          Page {page} of {totalPages}
        </span>

        <Button
          variant="outline"
          disabled={page >= totalPages}
          onClick={() => setPage((p) => p + 1)}
        >
          Next
        </Button>
      </div>
    </div>
  );
}
