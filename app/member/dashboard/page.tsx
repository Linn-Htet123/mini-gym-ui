/* eslint-disable no-undef */
"use client";

import { useActiveMembershipPackages } from "@/hooks/useMembershipPackage";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { convertDaysToMonthDays } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { useMemberPackageRegistration } from "@/hooks/useMemberRegistration";
import { useAuth } from "@/hooks/useAuth";
import { toast } from "sonner";
import FileDropZone from "@/components/ui/filedropzone";
import KPayInfo from "@/components/KpayInfo";

const MemberDashbBoardPage = () => {
  const { data, isLoading, isError } = useActiveMembershipPackages();
  const [selectedPackage, setSelectedPackage] = useState<any>(null);
  const [file, setFile] = useState<File | null>(null);

  const registerMutation = useMemberPackageRegistration();
  const { user } = useAuth();

  const registerPackage = () => {
    if (!selectedPackage || !file) return;

    registerMutation.mutate(
      {
        packageId: selectedPackage.id,
        memberId: user?.memberId ?? "",
        file,
      },
      {
        onSuccess: () => {
          setSelectedPackage(null);
          setFile(null);
          toast.success("Package registered successfully");
        },
        onError: () => {
          toast.error("Failed to register package");
        },
      }
    );
  };

  if (isLoading)
    return (
      <div className="p-6 space-y-4">
        {[...Array(3)].map((_, i) => (
          <Card key={i} className="p-4 animate-pulse">
            <Skeleton className="h-6 w-40 mb-2" />
            <Skeleton className="h-4 w-full mb-1" />
            <Skeleton className="h-4 w-1/2 mb-2" />
            <Skeleton className="h-4 w-1/3" />
          </Card>
        ))}
      </div>
    );

  if (isError)
    return (
      <div className="p-6 text-red-500 font-medium">
        Failed to load packages
      </div>
    );

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-3xl font-semibold tracking-tight mb-6">
        Active Membership Packages
      </h1>

      <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {data.data.map((pkg: any) => (
          <Card
            key={pkg.id}
            className="transition-transform hover:scale-[1.02] hover:shadow-lg"
          >
            <CardHeader>
              <CardTitle className="text-xl font-semibold">
                {pkg.title}
              </CardTitle>
              <CardDescription className="text-gray-600">
                {pkg.description}
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-3">
              <div className="flex items-center justify-between">
                <Badge variant="secondary" className="px-3 py-1">
                  ${pkg.price} / {convertDaysToMonthDays(pkg.duration_days)}
                </Badge>
              </div>

              <div className="text-sm text-muted-foreground flex justify-between">
                <span>Registrations:</span>
                <span className="font-medium">{pkg.registration_count}</span>
              </div>

              <div className="text-sm text-muted-foreground flex justify-between">
                <span>Subscriptions:</span>
                <span className="font-medium">{pkg.subscription_count}</span>
              </div>

              <Button
                variant="default"
                className="w-full mt-2"
                onClick={() => setSelectedPackage(pkg)}
              >
                Buy
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Purchase Modal */}
      {selectedPackage && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <Card className="w-full max-w-md shadow-xl">
            <CardHeader>
              <CardTitle>Complete Purchase</CardTitle>
              <CardDescription>
                Upload payment screenshot for{" "}
                <div className="my-3">
                  <KPayInfo phone="0912345678" name="KBZ Pay Name" />
                </div>
                <strong>{selectedPackage.title}</strong>
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-4">
              <FileDropZone file={file} onChange={setFile} />

              <Button
                className="w-full"
                disabled={registerMutation.isPending || !file}
                onClick={registerPackage}
              >
                {registerMutation.isPending ? "Submitting..." : "Submit"}
              </Button>

              <Button
                variant="outline"
                className="w-full"
                onClick={() => setSelectedPackage(null)}
              >
                Cancel
              </Button>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
};

export default MemberDashbBoardPage;
