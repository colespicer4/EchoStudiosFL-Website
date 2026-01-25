import { useState } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Loader2, CheckCircle2 } from "lucide-react";

const bookingFormSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  phone: z.string().optional(),
  company: z.string().optional(),
  message: z.string().optional(),
});

type BookingFormData = z.infer<typeof bookingFormSchema>;

interface BookingFormProps {
  config: {
    packageType: string;
    sessionCount: number;
    addOns: string[];
    totalPrice: number;
  };
  onBack: () => void;
}

export default function BookingForm({ config, onBack }: BookingFormProps) {
  const { toast } = useToast();
  const [submitted, setSubmitted] = useState(false);

  const form = useForm<BookingFormData>({
    resolver: zodResolver(bookingFormSchema),
  });

  const createBooking = useMutation({
    mutationFn: async (data: BookingFormData) => {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...data,
          packageType: config.packageType,
          sessionCount: config.sessionCount,
          addOns: config.addOns,
          totalPrice: config.totalPrice,
          contacted: false,
        }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || "Failed to submit booking");
      }

      return response.json();
    },
    onSuccess: () => {
      setSubmitted(true);
      toast({
        title: "Booking Submitted!",
        description: "We'll be in touch within 24 hours to confirm your session.",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Submission Failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: BookingFormData) => {
    createBooking.mutate(data);
  };

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center py-16 space-y-6"
      >
        <div className="w-20 h-20 rounded-full bg-emerald-600/20 flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-10 h-10 text-emerald-500" />
        </div>
        <h3 className="text-3xl font-bold text-ice-white">Booking Confirmed!</h3>
        <p className="text-platinum/60 max-w-md mx-auto">
          Thank you for choosing Echo Studios. We'll reach out within 24 hours to schedule your first session.
        </p>
        <Button
          onClick={() => window.location.reload()}
          variant="outline"
          className="mt-8"
        >
          Book Another Session
        </Button>
      </motion.div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="border-b border-white/10 pb-6">
        <h3 className="text-2xl font-bold text-ice-white mb-4">Complete Your Booking</h3>
        <div className="flex justify-between items-center text-sm">
          <span className="text-platinum/60">Package: <span className="text-ice-white font-medium capitalize">{config.packageType}</span></span>
          <span className="text-platinum/60">Sessions: <span className="text-ice-white font-medium">{config.sessionCount}/month</span></span>
          <span className="text-2xl font-bold text-emerald-500">${config.totalPrice.toLocaleString()}</span>
        </div>
      </div>

      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="name" className="text-platinum">Full Name *</Label>
            <Input
              id="name"
              {...form.register("name")}
              className="bg-white/5 border-white/10 text-ice-white"
              placeholder="John Doe"
            />
            {form.formState.errors.name && (
              <p className="text-sm text-red-400">{form.formState.errors.name.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="email" className="text-platinum">Email *</Label>
            <Input
              id="email"
              type="email"
              {...form.register("email")}
              className="bg-white/5 border-white/10 text-ice-white"
              placeholder="john@company.com"
            />
            {form.formState.errors.email && (
              <p className="text-sm text-red-400">{form.formState.errors.email.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="phone" className="text-platinum">Phone</Label>
            <Input
              id="phone"
              {...form.register("phone")}
              className="bg-white/5 border-white/10 text-ice-white"
              placeholder="+1 (555) 123-4567"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="company" className="text-platinum">Company</Label>
            <Input
              id="company"
              {...form.register("company")}
              className="bg-white/5 border-white/10 text-ice-white"
              placeholder="ACME Corp"
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="message" className="text-platinum">Additional Details</Label>
          <Textarea
            id="message"
            {...form.register("message")}
            className="bg-white/5 border-white/10 text-ice-white min-h-[100px]"
            placeholder="Tell us about your project, preferred dates, or any special requirements..."
          />
        </div>

        <div className="flex gap-4 pt-4">
          <Button
            type="button"
            onClick={onBack}
            variant="outline"
            className="flex-1"
            disabled={createBooking.isPending}
          >
            Back to Calculator
          </Button>
          <Button
            type="submit"
            className="flex-1 bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-500 hover:to-emerald-600"
            disabled={createBooking.isPending}
          >
            {createBooking.isPending ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Submitting...
              </>
            ) : (
              "Confirm Booking"
            )}
          </Button>
        </div>
      </form>
    </div>
  );
}
