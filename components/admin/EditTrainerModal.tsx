"use client";

import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useGetTrainer, useUpdateTrainer } from "@/hooks/useTrainer";
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from "@/components/ui/form";
import { useForm } from "react-hook-form";

export function EditTrainerModal({ trainerId }: { trainerId: string }) {
  const [open, setOpen] = useState(false);

  const { data: trainer, isLoading } = useGetTrainer(open ? trainerId : "");
  const updateMutation = useUpdateTrainer();

  const form = useForm({
    defaultValues: {
      name: "",
      specialization: "",
      bio: "",
      price_per_month: "",
    },
  });

  useEffect(() => {
    if (trainer) {
      form.reset({
        name: trainer.name,
        specialization: trainer.specialization,
        bio: trainer.bio,
        price_per_month: trainer.price_per_month,
      });
    }
  }, [trainer]);

  const onSubmit = (values: any) => {
    updateMutation.mutate(
      {
        id: trainerId,
        payload: {
          name: values.name,
          specialization: values.specialization,
          bio: values.bio,
          price_per_month: Number(values.price_per_month),
        },
      },
      {
        onSuccess: () => {
          setOpen(false);
        },
      }
    );
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="sm" variant="outline">
          Edit
        </Button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Edit Trainer</DialogTitle>
        </DialogHeader>

        {isLoading ? (
          <p>Loading...</p>
        ) : (
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Name</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="specialization"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Specialization</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="price_per_month"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Price per month</FormLabel>
                    <FormControl>
                      <Input type="number" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="bio"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Bio</FormLabel>
                    <FormControl>
                      <Textarea {...field} />
                    </FormControl>
                  </FormItem>
                )}
              />

              <Button type="submit" className="w-full">
                Update Trainer
              </Button>
            </form>
          </Form>
        )}
      </DialogContent>
    </Dialog>
  );
}
