"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { useLogout } from "@/hooks/useAuthMutation";
import { Bell, LogOut, Menu, X } from "lucide-react";
import React, { useState } from "react";
import { cn } from "@/lib/utils";
import { AuthGuard } from "@/components/AuthGuard";

const navLinks = [
  { href: "/admin/dashboard", label: "Packages" },
  { href: "/admin/trainers", label: "Trainers" },
  { href: "/admin/registrations", label: "Registrations" },
  { href: "/admin/members", label: "Members" },
  { href: "/admin/check-in", label: "Check In" },
  {
    href: "/admin/notifications",
    label: "",
    icon: Bell,
  },
];

const MemberDashboardLayout = ({ children }: { children: React.ReactNode }) => {
  const pathname = usePathname();
  const logout = useLogout();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col">
      <nav className="bg-white border-b shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold">Admin Dashboard</h1>
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) =>
              link.label ? (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "text-sm font-medium transition",
                    pathname === link.href
                      ? "text-black font-semibold"
                      : "text-gray-600 hover:text-gray-900"
                  )}
                >
                  {link.label}
                </Link>
              ) : link.icon ? (
                <Link key={link.href} href={link.href}>
                  {React.createElement(link.icon, {
                    className: cn(
                      "h-5 w-5 transition",
                      pathname === link.href
                        ? "text-black"
                        : "text-gray-600 hover:text-gray-900"
                    ),
                  })}
                </Link>
              ) : null
            )}

            <Button
              onClick={() => logout.mutate()}
              variant="outline"
              className="flex items-center gap-2 border-red-500 text-red-500 hover:bg-red-500 hover:text-white"
            >
              <LogOut className="h-4 w-4" />
              Logout
            </Button>
          </div>

          {/* Mobile Toggle */}
          <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden border-t bg-white px-4 py-3 space-y-3">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className={cn(
                  "block text-sm font-medium py-1",
                  pathname === link.href
                    ? "text-blue-600 font-semibold"
                    : "text-gray-700 hover:text-gray-900"
                )}
              >
                {link.icon ? "Notifications" : link.label}
              </Link>
            ))}

            <Button
              onClick={() => logout.mutate()}
              variant="outline"
              className="w-full flex items-center gap-2 border-red-500 text-red-500 hover:bg-red-500 hover:text-white"
            >
              <LogOut className="h-4 w-4" />
              Logout
            </Button>
          </div>
        )}
      </nav>

      <main className="flex-1">
        <AuthGuard requiredRole="admin">{children}</AuthGuard>
      </main>
    </div>
  );
};

export default MemberDashboardLayout;
