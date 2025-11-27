"use client";
import { AuthProvider } from "@/hooks/useAuth";
import { QueryProvider } from "@/providers/tanstackQuery";
import { Toaster } from "@/components/ui/sonner";

export const App = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  return (
    <QueryProvider>
      <Toaster />
      <AuthProvider>{children}</AuthProvider>
    </QueryProvider>
  );
};
