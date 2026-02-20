import { useState, useEffect, useMemo } from "react";
import { motion } from "framer-motion";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Loader2, CheckCircle2, ArrowLeft, Check, Calendar } from "lucide-react";
import emailjs from "@emailjs/browser";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

declare global {
  interface Window {
    gtag_report_conversion?: (url: string) => boolean;
  }
}

const EMAIL_SERVICE_ID = "service_g7ilun9";
const QUOTE_TEMPLATE_ID = "template_bv2shh7";
const EMAIL_PUBLIC_KEY = "_6YZqkZ7FfbtMwD4G";

interface PackageData {
  studioHours: number;
  episodeCount: number;
  addOns: string[];
  sessionCost: number;
  editingCost: number;
  addOnsCost: number;
  totalPrice: number;
  audioSync: boolean;
  virtualGuest: boolean;
  cinematicTrailer: boolean;
  teleprompter: boolean;
}

export default function BookPage() {
  const [, navigate] = useLocation();
  const { toast } = useToast();
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [message, setMessage] = useState("");
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [agreedToSms, setAgreedToSms] = useState(false);

  const packageData = useMemo<PackageData | null>(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const raw = params.get("data");
      if (raw) {
        const parsed = JSON.parse(decodeURIComponent(raw));
        if (typeof parsed.studioHours !== 'number' || typeof parsed.totalPrice !== 'number') return null;
        return {
          studioHours: parsed.studioHours ?? 1,
          episodeCount: parsed.episodeCount ?? 0,
          addOns: Array.isArray(parsed.addOns) ? parsed.addOns : ['raw-files'],
          sessionCost: parsed.sessionCost ?? 0,
          editingCost: parsed.editingCost ?? 0,
          addOnsCost: parsed.addOnsCost ?? 0,
          totalPrice: parsed.totalPrice ?? 0,
          audioSync: !!parsed.audioSync,
          virtualGuest: !!parsed.virtualGuest,
          cinematicTrailer: !!parsed.cinematicTrailer,
          teleprompter: !!parsed.teleprompter,
        };
      }
    } catch {}
    return null;
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (!packageData) {
    return (
      <div className="min-h-screen bg-background text-foreground flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center space-y-6">
            <h2 className="text-3xl font-bold text-white">No Package Selected</h2>
            <p className="text-gray-400">Head back to the calculator to build your package first.</p>
            <Button onClick={() => navigate("/#pricing")} className="bg-emerald-600 hover:bg-emerald-700 text-white">
              <ArrowLeft className="w-4 h-4 mr-2" /> Back to Calculator
            </Button>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  const getAddOnLabel = (id: string): string => {
    switch (id) {
      case 'raw-files': return 'Raw Files (Unsynced)';
      case 'audio-sync': return 'Audio Sync Service';
      case 'virtual-guest': return 'Virtual Guest Integration';
      case 'cinematic-trailer': return 'Cinematic Trailer';
      case 'teleprompter': return 'Teleprompter';
      default: return id;
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!agreedToTerms || !agreedToSms) {
      toast({ title: "Please agree to both terms to continue.", variant: "destructive" });
      return;
    }

    setIsSubmitting(true);

    const addOnsList = packageData.addOns
      .map(id => {
        const label = getAddOnLabel(id);
        const price = id === 'raw-files' ? 'INCLUDED' :
          id === 'audio-sync' ? '+$25' :
          id === 'virtual-guest' ? '+$25' :
          id === 'cinematic-trailer' ? '+$35' :
          id === 'teleprompter' ? '+$25' : '';
        return `• ${label}: ${price}`;
      })
      .join('\n');

    let details = `Session: Podcast\nHours: ${packageData.studioHours}\nEdited Episodes: ${packageData.episodeCount}\n\nAdd-Ons:\n${addOnsList}\n\nIMPORTANT: Raw Files are delivered unsynced unless Audio Sync service was purchased.`;

    if (packageData.virtualGuest) {
      details += `\n\n--- VIRTUAL GUEST SELECTED ---\nOur team will reach out to you within 24 hours to coordinate the technical setup for your remote guest.\n----------------------------------`;
    }

    if (message) {
      details += `\n\nAdditional Notes: ${message}`;
    }
    if (company) {
      details += `\nCompany: ${company}`;
    }
    if (phone) {
      details += `\nPhone: ${phone}`;
    }

    const templateParams = {
      user_name: name,
      user_email: email,
      package_details: details,
      total_price: `$${packageData.totalPrice.toLocaleString()}`
    };

    try {
      await emailjs.send(EMAIL_SERVICE_ID, QUOTE_TEMPLATE_ID, templateParams, EMAIL_PUBLIC_KEY);

      const bookingAddOns = [...packageData.addOns];
      if (packageData.episodeCount > 0) {
        bookingAddOns.push(`editing-${packageData.episodeCount}-episodes`);
      }

      const bookingPayload = {
        name,
        email,
        phone: phone || undefined,
        company: company || undefined,
        message: message || undefined,
        packageType: 'podcast',
        sessionCount: packageData.studioHours,
        addOns: bookingAddOns,
        totalPrice: packageData.totalPrice,
        contacted: false,
      };

      try {
        await fetch("/api/bookings", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(bookingPayload),
        });
      } catch {}

      setSubmitted(true);

      if (typeof window.gtag_report_conversion === 'function') {
        window.gtag_report_conversion("https://calendly.com/echostudiosfl/studio-session-deposit");
      }
    } catch (error) {
      console.error("Email failed:", error);
      toast({
        title: "Submission Failed",
        description: "There was an issue. Please try again or call us directly.",
        variant: "destructive",
      });
      setIsSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-background text-foreground flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center py-24 px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center space-y-6 max-w-md"
          >
            <div className="w-20 h-20 rounded-full bg-emerald-600/20 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-10 h-10 text-emerald-500" />
            </div>
            <h3 className="text-3xl font-bold text-white">Booking Submitted!</h3>
            <p className="text-gray-400">
              Thank you for choosing Echo Studios. We'll reach out within 24 hours to schedule your session and collect the $100 deposit.
            </p>
            <a
              href="https://calendly.com/echostudiosfl/studio-session-deposit"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-full transition-colors"
            >
              <Calendar className="w-5 h-5" />
              Schedule & Pay Deposit Now
            </a>
            <div>
              <Button
                onClick={() => navigate("/")}
                variant="outline"
                className="mt-4"
              >
                Back to Home
              </Button>
            </div>
          </motion.div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <Navbar />
      <div className="flex-1 py-24 px-4">
        <div className="max-w-4xl mx-auto">
          <button
            onClick={() => navigate("/#pricing")}
            className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-8"
            data-testid="link-back-calculator"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Calculator
          </button>

          <div className="text-center space-y-4 mb-12">
            <h2 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight">
              Complete Your Booking
            </h2>
            <p className="text-gray-400 text-lg">
              Review your package and fill in your details below.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            {/* Package Summary - Right on Desktop */}
            <div className="lg:col-span-2 lg:order-2">
              <div className="lg:sticky lg:top-24 border border-white/10 rounded-xl bg-white/[0.02] overflow-hidden">
                <div className="p-6 border-b border-white/10 bg-white/[0.03]">
                  <h4 className="text-lg font-bold text-white">Your Package</h4>
                </div>
                <div className="p-6 space-y-4">
                  <div className="flex justify-between items-center" data-testid="booking-summary-hours">
                    <div>
                      <span className="text-white text-sm">Studio Time</span>
                      <p className="text-xs text-gray-500">{packageData.studioHours} hour{packageData.studioHours > 1 ? 's' : ''}</p>
                    </div>
                    <span className="text-white font-semibold">${packageData.sessionCost}</span>
                  </div>

                  {packageData.episodeCount > 0 && (
                    <div className="flex justify-between items-center" data-testid="booking-summary-editing">
                      <div>
                        <span className="text-white text-sm">Edited Episodes</span>
                        <p className="text-xs text-gray-500">{packageData.episodeCount} × $50</p>
                      </div>
                      <span className="text-white font-semibold">${packageData.editingCost}</span>
                    </div>
                  )}

                  <div className="pt-3 border-t border-white/10 space-y-2">
                    <p className="text-xs text-gray-500 uppercase tracking-wider font-semibold">Add-Ons</p>
                    {packageData.addOns.map(id => (
                      <div key={id} className="flex justify-between items-center text-sm">
                        <span className="text-gray-400 flex items-center gap-2">
                          <Check className="w-3 h-3 text-emerald-500" /> {getAddOnLabel(id)}
                        </span>
                        <span className={id === 'raw-files' ? "text-emerald-500 text-xs font-semibold" : "text-white"}>
                          {id === 'raw-files' ? 'INCLUDED' :
                           id === 'audio-sync' ? '$25' :
                           id === 'virtual-guest' ? '$25' :
                           id === 'cinematic-trailer' ? '$35' :
                           id === 'teleprompter' ? '$25' : ''}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-4 border-t border-white/10">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-400 text-sm uppercase tracking-wider">Total</span>
                      <span data-testid="booking-total" className="text-3xl font-bold text-emerald-500">${packageData.totalPrice}</span>
                    </div>
                    <p className="text-xs text-gray-500 mt-2">
                      $100 deposit due today. Remainder invoiced after recording.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Booking Form - Left on Desktop */}
            <div className="lg:col-span-3 lg:order-1">
              <form onSubmit={handleSubmit} className="space-y-6 border border-white/10 rounded-xl bg-white/[0.02] p-6 md:p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-gray-300">Full Name *</Label>
                    <Input
                      id="name"
                      data-testid="input-name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                      className="bg-white/5 border-white/10 text-white"
                      placeholder="John Doe"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-gray-300">Email *</Label>
                    <Input
                      id="email"
                      type="email"
                      data-testid="input-email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="bg-white/5 border-white/10 text-white"
                      placeholder="john@company.com"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone" className="text-gray-300">Phone</Label>
                    <Input
                      id="phone"
                      data-testid="input-phone"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="bg-white/5 border-white/10 text-white"
                      placeholder="+1 (555) 123-4567"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="company" className="text-gray-300">Company</Label>
                    <Input
                      id="company"
                      data-testid="input-company"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      className="bg-white/5 border-white/10 text-white"
                      placeholder="ACME Corp"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message" className="text-gray-300">Additional Details</Label>
                  <Textarea
                    id="message"
                    data-testid="input-message"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="bg-white/5 border-white/10 text-white min-h-[100px]"
                    placeholder="Tell us about your project, preferred dates, or any special requirements..."
                  />
                </div>

                {/* Terms */}
                <label className="flex items-start gap-3 cursor-pointer group">
                  <div className="relative flex-shrink-0 mt-0.5">
                    <input
                      type="checkbox"
                      checked={agreedToTerms}
                      onChange={(e) => setAgreedToTerms(e.target.checked)}
                      className="sr-only"
                      data-testid="checkbox-terms"
                    />
                    <div className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-all ${
                      agreedToTerms
                        ? "bg-emerald-600 border-emerald-600"
                        : "border-gray-500 group-hover:border-gray-400"
                    }`}>
                      {agreedToTerms && <Check className="w-3 h-3 text-white" />}
                    </div>
                  </div>
                  <span className="text-xs text-gray-400 leading-relaxed">
                    I understand that $100 is due now to book, and the remaining balance is due upon invoice after recording.
                  </span>
                </label>

                {/* SMS Consent */}
                <label className="flex items-start gap-3 cursor-pointer group">
                  <div className="relative flex-shrink-0 mt-0.5">
                    <input
                      type="checkbox"
                      checked={agreedToSms}
                      onChange={(e) => setAgreedToSms(e.target.checked)}
                      className="sr-only"
                      data-testid="checkbox-sms"
                    />
                    <div className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-all ${
                      agreedToSms
                        ? "bg-emerald-600 border-emerald-600"
                        : "border-gray-500 group-hover:border-gray-400"
                    }`}>
                      {agreedToSms && <Check className="w-3 h-3 text-white" />}
                    </div>
                  </div>
                  <span className="text-xs text-gray-400 leading-relaxed">
                    I agree to receive SMS text messages from Echo Studios. I have read and agree to the{' '}
                    <a href="/terms-of-service" target="_blank" className="text-emerald-500 underline hover:text-emerald-400">Terms of Service</a>
                    {' '}and{' '}
                    <a href="/privacy-policy" target="_blank" className="text-emerald-500 underline hover:text-emerald-400">Privacy Policy</a>.
                  </span>
                </label>

                <Button
                  type="submit"
                  data-testid="button-submit-booking"
                  disabled={!agreedToTerms || !agreedToSms || !name.trim() || !email.trim() || isSubmitting}
                  size="lg"
                  className={`w-full px-8 py-6 text-base font-bold tracking-widest uppercase rounded-full transition-all ${
                    agreedToTerms && agreedToSms && name.trim() && email.trim() && !isSubmitting
                      ? "bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-500 hover:to-emerald-600 text-white"
                      : "bg-gray-700 text-gray-400 cursor-not-allowed opacity-60"
                  }`}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                      Processing...
                    </>
                  ) : (
                    <>
                      <Calendar className="w-5 h-5 mr-2" />
                      Confirm Booking
                    </>
                  )}
                </Button>

                <p className="text-[10px] text-gray-500 text-center leading-relaxed">
                  By clicking submit, you agree to receive text messages. Message & data rates may apply. Message frequency varies. Reply STOP to unsubscribe.
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
