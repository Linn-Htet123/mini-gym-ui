"use client";

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

interface KPayInfoProps {
  name: string;
  phone: string;
}

export default function KPayInfo({ name, phone }: KPayInfoProps) {
  return (
    <Card className="w-full shadow-sm border rounded-xl">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg font-semibold">
          KPay Information
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Name</span>
          <span className="font-medium">{name}</span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Phone</span>
          <span className="font-medium">{phone}</span>
        </div>
      </CardContent>
    </Card>
  );
}
