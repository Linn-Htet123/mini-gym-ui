/* eslint-disable no-undef */
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import FileDropZone from "@/components/ui/filedropzone";
import { useAuth } from "@/hooks/useAuth";
import {
  useCreateTrainerSubscription,
  useGetTrainers,
} from "@/hooks/useTrainer";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from "@/components/ui/dialog";
import KPayInfo from "@/components/KpayInfo";

const TrainersPage = () => {
  const { user } = useAuth();
  const [selectedTrainer, setSelectedTrainer] = useState<any>(null);
  const [file, setFile] = useState<File | null>(null);
  const [durationMonths, setDurationMonths] = useState<number>(1);

  const { data, isLoading, isError } = useGetTrainers({
    page: 1,
    limit: 10,
    search: "",
  });

  const createSubscription = useCreateTrainerSubscription();

  const buyTrainerSubscription = () => {
    if (!selectedTrainer || !file || !durationMonths) return;

    const formData = new FormData();
    formData.append("memberId", user?.memberId ?? "");
    formData.append("trainerId", selectedTrainer.id);
    formData.append("durationMonths", durationMonths.toString());
    formData.append("payment_screenshot", file);

    createSubscription.mutate(formData, {
      onSuccess: () => {
        setSelectedTrainer(null);
        setFile(null);
        setDurationMonths(1);
      },
    });
  };

  if (isLoading)
    return (
      <div className="p-6 space-y-4">
        {[...Array(3)].map((_, i) => (
          <Card key={i} className="p-4 animate-pulse">
            <div className="h-6 w-40 mb-2 bg-gray-300 rounded" />
            <div className="h-4 w-full mb-1 bg-gray-200 rounded" />
            <div className="h-4 w-1/2 mb-2 bg-gray-200 rounded" />
            <div className="h-4 w-1/3 bg-gray-200 rounded" />
          </Card>
        ))}
      </div>
    );

  if (isError)
    return (
      <div className="p-6 text-red-500 font-medium">
        Failed to load trainers
      </div>
    );

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-3xl font-semibold tracking-tight mb-6">Trainers</h1>

      <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {data.data.map((trainer: any) => (
          <Card
            key={trainer.id}
            className="transition-transform hover:scale-[1.02] hover:shadow-lg"
          >
            <CardHeader>
              <CardTitle className="text-xl font-semibold">
                {trainer.name}
              </CardTitle>
              <CardDescription className="text-gray-600">
                {trainer.specialization}
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-3">
              <div className="text-sm text-muted-foreground">{trainer.bio}</div>
              <div className="text-sm font-medium mt-2">
                ${trainer.price_per_month} / month
              </div>

              <Dialog
                open={selectedTrainer?.id === trainer.id}
                onOpenChange={(open) => !open && setSelectedTrainer(null)}
              >
                <DialogTrigger asChild>
                  <Button
                    variant="default"
                    className="w-full mt-2"
                    onClick={() => setSelectedTrainer(trainer)}
                  >
                    Buy Subscription
                  </Button>
                </DialogTrigger>

                <DialogContent className="sm:max-w-[500px]">
                  <DialogHeader>
                    <DialogTitle>Purchase Trainer Subscription</DialogTitle>
                    <DialogDescription>
                      Upload payment screenshot for{" "}
                      <strong>{trainer.name}</strong>
                    </DialogDescription>
                  </DialogHeader>

                  <div className="my-3">
                    <KPayInfo phone="0912345678" name="KBZ Pay Name" />
                  </div>

                  <FileDropZone file={file} onChange={setFile} />
                  <div className="space-y-4">
                    <div>
                      <span className="block mb-1">Duration (months)</span>
                      <input
                        type="number"
                        min={1}
                        value={durationMonths}
                        onChange={(e) =>
                          setDurationMonths(Number(e.target.value))
                        }
                        className="w-full border rounded px-3 py-2"
                      />
                    </div>

                    <Button
                      className="w-full"
                      disabled={createSubscription.isPending || !file}
                      onClick={buyTrainerSubscription}
                    >
                      {createSubscription.isPending
                        ? "Submitting..."
                        : "Submit"}
                    </Button>

                    <Button
                      variant="outline"
                      className="w-full"
                      onClick={() => setSelectedTrainer(null)}
                    >
                      Cancel
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default TrainersPage;
