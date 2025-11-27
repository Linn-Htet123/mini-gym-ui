"use client";

import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import Link from "next/link";

const UnauthorizedPage = () => {
  const { isAdmin } = useAuth();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-6">
      <h1 className="text-4xl font-bold mb-4">Unauthorized Access</h1>
      <p className="text-gray-500">
        You don’t have permission to view this page.
      </p>
      <Link href={isAdmin ? "/admin/dashboard" : "/member/dashboard"}>
        <Button className="mt-6">Go to Dashboard</Button>
      </Link>
    </div>
  );
};

export default UnauthorizedPage;
