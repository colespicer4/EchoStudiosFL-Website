import { useState } from "react";
import { Check, Loader2 } from "lucide-react";
import { Link } from "wouter";
import emailjs from "@emailjs/browser";
import SEOHead from "@/components/seo-head";

const EMAIL_SERVICE_ID = "service_g7ilun9";
const QUOTE_TEMPLATE_ID = "template_bv2shh7";
const EMAIL_PUBLIC_KEY = "_6YZqkZ7FfbtMwD4G";

export default function SMSCompliance() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [agreedToSms, setAgreedToSms] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const canSubmit = name.trim() && email.trim() && phone.trim() && !isSubmitting;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit) return;

    setIsSubmitting(true);
    try {
      await emailjs.send(EMAIL_SERVICE_ID, QUOTE_TEMPLATE_ID, {
        user_name: name,
        user_email: email,
        package_details: `Phone: ${phone}\nMessage: ${message || "N/A"}\nSMS Consent: ${agreedToSms ? "Yes" : "No"}`,
        total_price: "Contact Inquiry"
      }, EMAIL_PUBLIC_KEY);
      setSubmitted(true);
    } catch (error) {
      console.error("Email failed:", error);
      alert("There was an issue sending your message. Please try again or call us directly at 561-674-2771.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-start px-4 py-8">
      <SEOHead
        title="Contact Echo Studios | SMS Compliance"
        description="Contact Echo Studios for podcast recording and video production inquiries in Boca Raton, FL."
        canonicalPath="/sms-compliance"
      />

      <div className="w-full max-w-md mx-auto">
        <div className="text-center mb-8">
          <img
            src="/favicon.png"
            alt="Echo Studios Logo"
            className="w-20 h-20 mx-auto mb-6 rounded-xl"
          />
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900">Echo Podcasting FL: SMS Registration</h1>
        </div>

        {submitted ? (
          <div className="text-center py-12">
            <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
              <Check className="w-8 h-8 text-green-600" />
            </div>
            <h2 className="text-xl font-bold text-gray-900 mb-2">Message Sent</h2>
            <p className="text-gray-600">Thank you for reaching out. We'll get back to you shortly.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                Full Name *
              </label>
              <input
                id="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
                placeholder="Your full name"
                data-testid="input-name"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                Email Address *
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
                placeholder="you@example.com"
                data-testid="input-email"
              />
            </div>

            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
                Phone Number *
              </label>
              <input
                id="phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
                placeholder="(555) 123-4567"
                data-testid="input-phone"
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
                Message (Optional)
              </label>
              <textarea
                id="message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={3}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 resize-none"
                placeholder="Tell us about your project..."
                data-testid="input-message"
              />
            </div>

            <label className="flex items-start gap-3 cursor-pointer" data-testid="checkbox-sms-consent">
              <div className="relative flex-shrink-0 mt-0.5">
                <input
                  type="checkbox"
                  checked={agreedToSms}
                  onChange={(e) => setAgreedToSms(e.target.checked)}
                  className="sr-only"
                />
                <div className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-all ${
                  agreedToSms
                    ? "bg-green-600 border-green-600"
                    : "border-gray-400"
                }`}>
                  {agreedToSms && <Check className="w-3 h-3 text-white" />}
                </div>
              </div>
              <span className="text-xs text-gray-600 leading-relaxed">
                I agree to receive SMS text messages from Echo Studios. I have read and agree to the{' '}
                <Link href="/terms-of-service" className="text-green-600 underline">Terms of Service</Link>
                {' '}and{' '}
                <Link href="/privacy-policy" className="text-green-600 underline">Privacy Policy</Link>.
              </span>
            </label>

            <button
              type="submit"
              disabled={!canSubmit}
              className={`w-full py-3 rounded-lg font-bold text-white transition-all ${
                canSubmit
                  ? "bg-green-600 hover:bg-green-700"
                  : "bg-gray-300 cursor-not-allowed"
              }`}
              data-testid="button-submit"
            >
              {isSubmitting ? (
                <span className="flex items-center justify-center gap-2">
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Sending...
                </span>
              ) : (
                "Submit"
              )}
            </button>

            <p className="text-sm text-gray-600 text-center leading-relaxed">
              By clicking submit, I authorize <strong>Echo Podcasting FL</strong> to send me text messages regarding my <strong>bookings and studio inquiries</strong>. Message frequency varies. Message & data rates may apply. Reply STOP to unsubscribe at any time. View our{' '}
              <Link href="/privacy-policy" className="text-green-600 underline">Privacy Policy</Link>
              {' '}and{' '}
              <Link href="/terms-of-service" className="text-green-600 underline">Terms of Service</Link>.
            </p>
          </form>
        )}

        <div className="mt-10 pt-6 border-t border-gray-200 flex items-center justify-center gap-4">
          <Link href="/privacy-policy" className="text-sm text-gray-500 hover:text-gray-700 transition-colors">
            Privacy Policy
          </Link>
          <span className="text-gray-300">|</span>
          <Link href="/terms-of-service" className="text-sm text-gray-500 hover:text-gray-700 transition-colors">
            Terms of Service
          </Link>
        </div>
      </div>
    </div>
  );
}
