"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@/components/ui/table";

import {
  useGetMembershipPackageList,
  useUpdateMembershipPackageStatus,
} from "@/hooks/useMembershipPackage";

import { CreatePackageModal } from "@/components/admin/CreatePackageModal";
import { EditPackageModal } from "@/components/admin/EditPackageModal";
import { Skeleton } from "@/components/ui/skeleton";
import { convertDaysToMonthDays } from "@/lib/utils";
export default function MembershipPackageListPage() {
  const [page, setPage] = useState(1);
  const limit = 10;

  const [search, setSearch] = useState("");
  const [editData, setEditData] = useState<any | null>(null);

  const { data, isLoading } = useGetMembershipPackageList({
    page,
    limit,
    search,
  });

  const updateStatusMutation = useUpdateMembershipPackageStatus();

  const packages = data?.data || [];
  const totalPages = data?.totalPages || 1;

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <Input
          placeholder="Search package..."
          className="w-64"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <CreatePackageModal />
      </div>

      {/* Table */}
      <div className="border rounded-lg">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Title</TableHead>
              <TableHead>Price</TableHead>
              <TableHead>Duration</TableHead>
              <TableHead>Registrations</TableHead>
              <TableHead>Subscriptions</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {isLoading ? (
              <TableRow>
                <TableCell colSpan={7} className="text-center py-6">
                  <div className="space-y-2">
                    <Skeleton className="h-4 w-48 mx-auto" />
                    <Skeleton className="h-4 w-64 mx-auto" />
                  </div>
                </TableCell>
              </TableRow>
            ) : packages.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} className="text-center py-6">
                  No packages found
                </TableCell>
              </TableRow>
            ) : (
              packages.map((pkg: any) => (
                <TableRow key={pkg.id}>
                  <TableCell className="font-medium">{pkg.title}</TableCell>

                  <TableCell>{pkg.price.toLocaleString()} MMK</TableCell>

                  <TableCell>
                    {pkg.duration_days} days{" "}
                    <span className="text-sm text-muted-foreground">
                      ({convertDaysToMonthDays(pkg.duration_days)})
                    </span>
                  </TableCell>

                  <TableCell>{pkg.registration_count}</TableCell>
                  <TableCell>{pkg.subscription_count}</TableCell>

                  <TableCell>
                    {pkg.is_active ? (
                      <span className="text-green-600 font-medium">Active</span>
                    ) : (
                      <span className="text-red-600 font-medium">Inactive</span>
                    )}
                  </TableCell>

                  <TableCell className="flex gap-2">
                    <Button
                      size="sm"
                      variant={pkg.is_active ? "secondary" : "default"}
                      onClick={() =>
                        updateStatusMutation.mutate({
                          id: pkg.id,
                          is_active: !pkg.is_active,
                        })
                      }
                    >
                      {pkg.is_active ? "Disable" : "Activate"}
                    </Button>

                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => setEditData(pkg)}
                    >
                      Edit
                    </Button>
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

      {editData && (
        <EditPackageModal data={editData} onClose={() => setEditData(null)} />
      )}
    </div>
  );
}
