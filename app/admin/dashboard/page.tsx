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
import { useGetMembershipPackageList } from "@/hooks/useMembershipPackage";
import { CreatePackageModal } from "@/components/admin/CreatePackageModal";
import { convertDaysToMonthDays } from "@/lib/utils";

export default function MembershipPackageListPage() {
  const [page, setPage] = useState(1);
  const limit = 10;

  const [search, setSearch] = useState("");

  const { data, isLoading } = useGetMembershipPackageList({
    page,
    limit,
    search,
  });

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
            </TableRow>
          </TableHeader>

          <TableBody>
            {isLoading ? (
              <TableRow>
                <TableCell colSpan={6} className="text-center py-6">
                  Loading...
                </TableCell>
              </TableRow>
            ) : packages.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="text-center py-6">
                  No packages found
                </TableCell>
              </TableRow>
            ) : (
              packages.map((pkg: any) => (
                <TableRow key={pkg.id}>
                  <TableCell>{pkg.title}</TableCell>
                  <TableCell>{pkg.price} MMK</TableCell>
                  <TableCell>
                    {pkg.duration_days} days (
                    {convertDaysToMonthDays(pkg.duration_days)})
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
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      {/* Pagination */}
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
