"use client";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { rejectRegistrationSchema } from "@/validation/rejectRegistration.schema";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useRejectRegistration } from "@/hooks/useMemberRegistration";

export function RejectRegistrationModal({
  open,
  onClose,
  registrationId,
}: {
  open: boolean;
  onClose: () => void;
  registrationId: string | null;
}) {
  const rejectMutation = useRejectRegistration();

  const form = useForm<z.infer<typeof rejectRegistrationSchema>>({
    resolver: zodResolver(rejectRegistrationSchema),
    defaultValues: { reason: "" },
  });

  const onSubmit = (values: z.infer<typeof rejectRegistrationSchema>) => {
    if (!registrationId) return;

    rejectMutation.mutate(
      {
        id: registrationId,
        reason: values.reason,
      },
      {
        onSuccess: () => {
          form.reset();
          onClose();
        },
      }
    );
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Reject Registration</DialogTitle>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="reason"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Reason</FormLabel>
                  <FormControl>
                    <Textarea placeholder="Write reason..." {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button
              type="submit"
              className="w-full"
              disabled={rejectMutation.isPending}
            >
              {rejectMutation.isPending ? "Submitting..." : "Submit"}
            </Button>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
