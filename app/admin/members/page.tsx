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

                  <TableCell>
                    <div className="space-y-2">
                      {/* Membership Section */}
                      {(m.activeSubscription ||
                        m.subscriptions?.length > 0) && (
                        <div>
                          <p className="font-semibold text-sm mb-1">
                            Membership
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {m.activeSubscription && (
                              <Badge className="bg-green-600 text-white">
                                {m.activeSubscription.packageTitle} (Active)
                              </Badge>
                            )}

                            {m.subscriptions?.map((sub: any) => (
                              <Badge
                                key={sub.id}
                                className={
                                  sub.status === "active"
                                    ? "bg-green-600 text-white"
                                    : "bg-gray-300 text-black"
                                }
                              >
                                {sub.packageTitle}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Trainer Section */}
                      {m.trainerSubscriptions?.length > 0 && (
                        <div>
                          <p className="font-semibold text-sm mb-1">Trainer</p>
                          <div className="flex flex-wrap gap-2">
                            {m.trainerSubscriptions.map((ts: any) => (
                              <Badge
                                key={ts.id}
                                className="bg-blue-600 text-white"
                              >
                                {ts.trainerName}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* No Plan */}
                      {!m.activeSubscription &&
                        (!m.subscriptions || m.subscriptions.length === 0) &&
                        (!m.trainerSubscriptions ||
                          m.trainerSubscriptions.length === 0) && (
                          <Badge className="bg-gray-300 text-black">
                            No Plan
                          </Badge>
                        )}
                    </div>
                  </TableCell>

                  {/* ------------------- DUE DATE COLUMN ------------------- */}
                  <TableCell>
                    <div className="space-y-2 text-sm">
                      {/* Active Membership */}
                      {m.activeSubscription && (
                        <div>
                          <span className="font-semibold">Membership:</span>{" "}
                          {new Date(
                            m.activeSubscription.endDate
                          ).toLocaleDateString()}
                        </div>
                      )}

                      {/* Old Membership */}
                      {m.subscriptions?.map((sub: any) => (
                        <div key={sub.id}>
                          <span className="font-semibold">Membership:</span>{" "}
                          {new Date(sub.endDate).toLocaleDateString()}
                        </div>
                      ))}

                      {/* Trainer */}
                      {m.trainerSubscriptions?.map((ts: any) => (
                        <div key={ts.id}>
                          <span className="font-semibold">Trainer:</span>{" "}
                          {new Date(ts.endDate).toLocaleDateString()}
                        </div>
                      ))}
                    </div>
                  </TableCell>

                  {/* ------------------- DAYS LEFT COLUMN ------------------- */}
                  <TableCell>
                    <div className="space-y-2">
                      {/* Active Subscription */}
                      {m.activeSubscription && (
                        <div className="flex items-center gap-2">
                          <span className="text-xs text-muted-foreground">
                            Active:
                          </span>
                          <Badge className="bg-green-600 text-white">
                            {m.activeSubscription.daysRemaining} days
                          </Badge>
                        </div>
                      )}

                      {/* Other Subscriptions */}
                      {m.subscriptions?.map((sub: any) => (
                        <div key={sub.id} className="flex items-center gap-2">
                          <span className="text-xs text-muted-foreground">
                            Plan:
                          </span>
                          <Badge className="bg-gray-300 text-black">
                            {sub.daysRemaining} days
                          </Badge>
                        </div>
                      ))}

                      {/* Trainer Subscriptions */}
                      {m.trainerSubscriptions?.map((ts: any) => (
                        <div key={ts.id} className="flex items-center gap-2">
                          <span className="text-xs text-muted-foreground">
                            Trainer:
                          </span>
                          <Badge className="bg-blue-600 text-white">
                            {ts.daysRemaining} days
                          </Badge>
                        </div>
                      ))}
                    </div>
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
