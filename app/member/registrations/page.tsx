"use client";

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { cn, convertDaysToMonthDays } from "@/lib/utils";
import { useMyMemberRegistrations } from "@/hooks/useMemberRegistration";

const statusColor = {
  pending: "bg-yellow-500",
  approved: "bg-green-600",
  rejected: "bg-red-600",
};

export default function MemberRegistrationsPage() {
  const { data, isLoading, isError } = useMyMemberRegistrations();

  if (isLoading)
    return (
      <div className="p-6 space-y-4">
        {[...Array(3)].map((_, i) => (
          <Card key={i} className="p-4">
            <Skeleton className="h-6 w-48 mb-3" />
            <Skeleton className="h-4 w-full mb-2" />
            <Skeleton className="h-4 w-1/2" />
          </Card>
        ))}
      </div>
    );

  if (isError)
    return (
      <div className="text-red-500 p-6 text-lg font-semibold">
        Failed to load member registrations
      </div>
    );

  const member = data.data;
  const registrations = member.packages;

  return (
    <div className="p-6">
      <h1 className="text-3xl font-semibold mb-4">My Package Registrations</h1>

      {/* Member Info */}
      <Card className="mb-6">
        <CardHeader>
          <CardTitle className="text-xl">Member Information</CardTitle>
        </CardHeader>
        <CardContent>
          <p>
            <strong>Name:</strong> {member.member_name}
          </p>
          <p>
            <strong>Total Registrations:</strong> {member.total_registrations}
          </p>
        </CardContent>
      </Card>

      {/* Registration List */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {registrations.map((item: any) => (
          <Card
            key={item.registration_id}
            className="hover:shadow-md transition"
          >
            <CardHeader>
              <CardTitle>{item.package.title}</CardTitle>
            </CardHeader>

            <CardContent className="space-y-3">
              <Badge
                className={cn(
                  "text-white capitalize",
                  statusColor[
                    item.registration_status as keyof typeof statusColor
                  ]
                )}
              >
                {item.registration_status}
              </Badge>

              {item.rejection_reason && (
                <p className="text-sm text-red-500">
                  <strong>Reason:</strong> {item.rejection_reason}
                </p>
              )}

              <p className="text-sm">
                <strong>Price:</strong> MMK {item.package.price}
              </p>

              <p className="text-sm">
                <strong>Duration:</strong>{" "}
                {convertDaysToMonthDays(item.package.duration_days)}
              </p>

              <p className="text-sm">
                <strong>Registered At:</strong>{" "}
                {new Date(item.registered_at).toLocaleString()}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
