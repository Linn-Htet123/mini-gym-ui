"use client";

import { useState } from "react";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@/components/ui/table";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import {
  useApproveRegistration,
  useRegistrationList,
} from "@/hooks/useMemberRegistration";
import { RejectRegistrationModal } from "@/components/admin/RejectRegistrationModal";
import { getImageUrl } from "@/lib/utils";
import { Eye } from "lucide-react";

export default function AdminRegistrationListPage() {
  const [page, setPage] = useState(1);
  const limit = 10;
  const [search, setSearch] = useState("");

  const [selected, setSelected] = useState<any>(null);
  const [detailOpen, setDetailOpen] = useState(false);

  const [screenshotUrl, setScreenshotUrl] = useState<string | null>(null);

  const [rejectId, setRejectId] = useState<string | null>(null);
  const [rejectOpen, setRejectOpen] = useState(false);

  const { data, isLoading } = useRegistrationList({ page, limit, search });
  const approveMutation = useApproveRegistration();

  const registrations = data?.data || [];
  const totalPages = data?.totalPages || 1;

  const openDetails = (row: any) => {
    setSelected(row);
    setDetailOpen(true);
  };

  const openReject = (id: string) => {
    setRejectId(id);
    setRejectOpen(true);
  };

  const openScreenshot = (url: string) => {
    setScreenshotUrl(url);
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <Input
          placeholder="Search member or package..."
          className="w-64"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* TABLE */}
      <div className="border rounded-lg">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Member</TableHead>
              <TableHead>Package</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {isLoading ? (
              <TableRow>
                <TableCell colSpan={5} className="text-center py-6">
                  Loading...
                </TableCell>
              </TableRow>
            ) : registrations.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} className="text-center py-6">
                  No registrations found
                </TableCell>
              </TableRow>
            ) : (
              registrations.map((reg: any) => (
                <TableRow key={reg.id}>
                  <TableCell>{reg.memberName}</TableCell>
                  <TableCell>{reg.packageTitle}</TableCell>

                  <TableCell>
                    {reg.registration_status === "pending" && (
                      <Badge className="bg-yellow-200">Pending</Badge>
                    )}
                    {reg.registration_status === "approved" && (
                      <Badge className="bg-green-600 text-white">
                        Approved
                      </Badge>
                    )}
                    {reg.registration_status === "rejected" && (
                      <Badge className="bg-red-600 text-white">Rejected</Badge>
                    )}
                  </TableCell>

                  <TableCell>
                    {new Date(reg.created_at).toLocaleString()}
                  </TableCell>

                  <TableCell className="space-x-2">
                    <Button
                      size="sm"
                      onClick={() => openDetails(reg)}
                      variant={"outline"}
                    >
                      <Eye className="w-4 h-4" />
                    </Button>

                    {reg.registration_status === "pending" && (
                      <>
                        <Button
                          size="sm"
                          onClick={() => approveMutation.mutate(reg.id)}
                          disabled={approveMutation.isPending}
                        >
                          Approve
                        </Button>

                        <Button
                          size="sm"
                          variant="destructive"
                          onClick={() => openReject(reg.id)}
                        >
                          Reject
                        </Button>
                      </>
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

      {/* DETAILS MODAL */}
      <Dialog open={detailOpen} onOpenChange={setDetailOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Registration Details</DialogTitle>
          </DialogHeader>

          {selected && (
            <div className="space-y-4">
              <p>
                <strong>Member:</strong> {selected.memberName}
              </p>
              <p>
                <strong>Package:</strong> {selected.packageTitle}
              </p>

              <p>
                <strong>Status:</strong>{" "}
                <Badge
                  className={
                    selected.registration_status === "approved"
                      ? "bg-green-600 text-white"
                      : selected.registration_status === "rejected"
                        ? "bg-red-600 text-white"
                        : "bg-yellow-200"
                  }
                >
                  {selected.registration_status}
                </Badge>
              </p>

              {selected.rejection_reason && (
                <p className="text-red-500">
                  <strong>Rejection Reason:</strong> {selected.rejection_reason}
                </p>
              )}

              <p className="text-sm text-muted-foreground">
                {new Date(selected.created_at).toLocaleString()}
              </p>

              <div className="flex flex-col gap-2">
                <span className="text-sm font-semibold">
                  Payment Screenshot
                </span>

                <button
                  onClick={() =>
                    openScreenshot(getImageUrl(selected.payment_screenshot_url))
                  }
                  className="group rounded-xl overflow-hidden border shadow-sm hover:shadow-md hover:border-primary transition-all"
                >
                  <img
                    src={getImageUrl(selected.payment_screenshot_url)}
                    alt="Payment Screenshot"
                    className="w-full h-auto object-cover group-hover:scale-[1.02] transition-all"
                  />
                </button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Screenshot Modal */}
      <Dialog
        open={!!screenshotUrl}
        onOpenChange={() => setScreenshotUrl(null)}
      >
        <DialogContent className="max-w-3xl">
          <DialogTitle />
          {screenshotUrl && (
            <img
              src={screenshotUrl}
              alt="Screenshot"
              width={800}
              height={800}
              className="rounded-lg"
            />
          )}
        </DialogContent>
      </Dialog>

      {/* Reject Modal */}
      <RejectRegistrationModal
        open={rejectOpen}
        onClose={() => setRejectOpen(false)}
        registrationId={rejectId}
      />
    </div>
  );
}
