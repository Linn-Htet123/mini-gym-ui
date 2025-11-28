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
import { useGetTrainers } from "@/hooks/useTrainer";
import { CreateTrainerModal } from "@/components/admin/CreateTrainerModal";
import { Skeleton } from "@/components/ui/skeleton";
import { EditTrainerModal } from "@/components/admin/EditTrainerModal";
import { DeleteTrainerButton } from "@/components/admin/DeleteTrainerButton";

export default function TrainersPage() {
  const [page, setPage] = useState(1);
  const limit = 10;
  const [search, setSearch] = useState("");

  const { data, isLoading } = useGetTrainers({ page, limit, search });

  const trainers = data?.data || [];
  const totalPages = data?.totalPages || 1;

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <Input
          placeholder="Search trainer..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-64"
        />

        <CreateTrainerModal />
      </div>

      <div className="border rounded-lg">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Specialization</TableHead>
              <TableHead>Price / month</TableHead>
              <TableHead>Joined</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {isLoading ? (
              <TableRow>
                <TableCell colSpan={4} className="text-center py-6">
                  <div className="space-y-2">
                    <Skeleton className="h-4 w-48 mx-auto" />
                    <Skeleton className="h-4 w-64 mx-auto" />
                  </div>
                </TableCell>
              </TableRow>
            ) : trainers.length === 0 ? (
              <TableRow>
                <TableCell colSpan={4} className="text-center py-6">
                  No trainers found
                </TableCell>
              </TableRow>
            ) : (
              trainers.map((t: any) => (
                <TableRow key={t.id}>
                  <TableCell className="font-medium">{t.name}</TableCell>
                  <TableCell>{t.specialization}</TableCell>
                  <TableCell>{Number(t.price_per_month).toFixed(2)}</TableCell>
                  <TableCell>
                    {new Date(t.created_at).toLocaleDateString()}
                  </TableCell>
                  <TableCell className="flex gap-2">
                    <EditTrainerModal trainerId={t.id} />

                    <DeleteTrainerButton trainerId={t.id} />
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
