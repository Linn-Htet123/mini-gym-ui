"use client";
import { AuthProvider } from "@/hooks/useAuth";
import { QueryProvider } from "@/providers/tanstackQuery";

export const App = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  return (
    <QueryProvider>
      <AuthProvider>{children}</AuthProvider>
    </QueryProvider>
  );
};
