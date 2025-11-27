/* eslint-disable no-undef */
"use client";

import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import React, { useRef } from "react";
import QRCode from "react-qr-code";

const QRPage = () => {
  const { user } = useAuth();
  const qrRef = useRef<HTMLDivElement>(null);

  if (!user) {
    return (
      <div className="flex items-center justify-center h-full p-6">
        <p className="text-muted-foreground text-lg">No user data available</p>
      </div>
    );
  }

  const downloadQRCode = () => {
    if (!qrRef.current) return;

    const svg = qrRef.current.querySelector("svg");
    if (!svg) return;

    const svgData = new XMLSerializer().serializeToString(svg);
    const canvas = document.createElement("canvas");
    const size = 300; // desired download size in px
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const img = new Image();
    const svgBlob = new Blob([svgData], {
      type: "image/svg+xml;charset=utf-8",
    });
    const url = URL.createObjectURL(svgBlob);

    img.onload = () => {
      ctx.fillStyle = "white"; // optional: white background
      ctx.fillRect(0, 0, size, size);
      ctx.drawImage(img, 0, 0, size, size);
      URL.revokeObjectURL(url);

      canvas.toBlob((blob) => {
        if (!blob) return;
        const link = document.createElement("a");
        link.href = URL.createObjectURL(blob);
        link.download = `QR-${user.memberId}.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      });
    };

    img.src = url;
  };

  return (
    <div className="flex flex-col items-center justify-start min-h-screen p-6 space-y-6 bg-gray-50">
      <h1 className="text-2xl font-semibold">Your QR Code</h1>

      <div className="bg-white p-4 rounded-xl shadow-md" ref={qrRef}>
        <QRCode
          size={256}
          style={{ height: "auto", maxWidth: "100%", width: "100%" }}
          value={user.memberId ?? ""}
          viewBox="0 0 256 256"
        />
      </div>

      <div className="text-center space-y-1">
        <p className="text-sm text-muted-foreground">
          Member ID: <span className="font-medium">{user.memberId}</span>
        </p>
        <p className="text-sm text-muted-foreground">{user.email}</p>
      </div>

      <Button onClick={downloadQRCode}>Download QR</Button>
    </div>
  );
};

export default QRPage;
