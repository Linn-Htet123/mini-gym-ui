"use client";

import { useCheckIn } from "@/hooks/useCheckIn";
import { Scanner } from "@yudiel/react-qr-scanner";

const CheckInPage = () => {
  const { mutate } = useCheckIn();

  const handleScan = (result: string) => {
    mutate(result);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-lg w-full max-w-md p-6 space-y-6">
        <h1 className="text-2xl font-bold text-center">QR Check-In</h1>
        <p className="text-gray-500 text-center">
          Align the QR code inside the frame to check in
        </p>

        <div className="w-full aspect-square rounded-lg overflow-hidden border-4 border-dashed border-gray-200">
          <Scanner
            onScan={(result) => {
              const text = result?.[0].rawValue;
              if (text) {
                handleScan(text);
              }
            }}
            onError={(error) => console.error(error)}
          />
        </div>
      </div>
    </div>
  );
};

export default CheckInPage;
