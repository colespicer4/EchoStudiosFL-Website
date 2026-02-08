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
    <div style={{ minHeight: "100vh", backgroundColor: "#ffffff", color: "#000000", padding: "20px" }}>
      <SEOHead
        title="Echo Podcasting FL | Contact & SMS Registration"
        description="Contact Echo Podcasting FL for podcast recording and video production inquiries in Boca Raton, FL."
        canonicalPath="/sms-compliance"
      />

      <div style={{ maxWidth: "480px", margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: "32px" }}>
          <img
            src="/favicon.png"
            alt="Echo Podcasting FL Logo"
            style={{ width: "80px", height: "80px", margin: "0 auto 24px", borderRadius: "12px", display: "block" }}
          />
          <h1 style={{ fontSize: "32px", fontWeight: "bold", color: "#000000", lineHeight: 1.2 }}>
            Echo Podcasting FL Contact Form
          </h1>
        </div>

        {submitted ? (
          <div style={{ textAlign: "center", padding: "48px 0" }}>
            <div style={{ width: "64px", height: "64px", borderRadius: "50%", backgroundColor: "#dcfce7", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px" }}>
              <Check style={{ width: "32px", height: "32px", color: "#16a34a" }} />
            </div>
            <h2 style={{ fontSize: "20px", fontWeight: "bold", color: "#000000", marginBottom: "8px" }}>Message Sent</h2>
            <p style={{ color: "#444444", fontSize: "16px" }}>Thank you for reaching out. We'll get back to you shortly.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: "16px" }}>
              <label htmlFor="name" style={{ display: "block", fontSize: "14px", fontWeight: 600, color: "#000000", marginBottom: "4px" }}>
                Full Name *
              </label>
              <input
                id="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                style={{ width: "100%", padding: "12px 16px", border: "1px solid #cccccc", borderRadius: "8px", fontSize: "16px", color: "#000000", backgroundColor: "#ffffff", boxSizing: "border-box" }}
                placeholder="Your full name"
                data-testid="input-name"
              />
            </div>

            <div style={{ marginBottom: "16px" }}>
              <label htmlFor="email" style={{ display: "block", fontSize: "14px", fontWeight: 600, color: "#000000", marginBottom: "4px" }}>
                Email Address *
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                style={{ width: "100%", padding: "12px 16px", border: "1px solid #cccccc", borderRadius: "8px", fontSize: "16px", color: "#000000", backgroundColor: "#ffffff", boxSizing: "border-box" }}
                placeholder="you@example.com"
                data-testid="input-email"
              />
            </div>

            <div style={{ marginBottom: "16px" }}>
              <label htmlFor="phone" style={{ display: "block", fontSize: "14px", fontWeight: 600, color: "#000000", marginBottom: "4px" }}>
                Phone Number *
              </label>
              <input
                id="phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
                style={{ width: "100%", padding: "12px 16px", border: "1px solid #cccccc", borderRadius: "8px", fontSize: "16px", color: "#000000", backgroundColor: "#ffffff", boxSizing: "border-box" }}
                placeholder="(555) 123-4567"
                data-testid="input-phone"
              />
            </div>

            <div style={{ marginBottom: "16px" }}>
              <label htmlFor="message" style={{ display: "block", fontSize: "14px", fontWeight: 600, color: "#000000", marginBottom: "4px" }}>
                Message (Optional)
              </label>
              <textarea
                id="message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={3}
                style={{ width: "100%", padding: "12px 16px", border: "1px solid #cccccc", borderRadius: "8px", fontSize: "16px", color: "#000000", backgroundColor: "#ffffff", resize: "none", boxSizing: "border-box" }}
                placeholder="Tell us about your project..."
                data-testid="input-message"
              />
            </div>

            <label style={{ display: "flex", alignItems: "flex-start", gap: "12px", cursor: "pointer", marginBottom: "16px" }} data-testid="checkbox-sms-consent">
              <div style={{ position: "relative", flexShrink: 0, marginTop: "2px" }}>
                <input
                  type="checkbox"
                  checked={agreedToSms}
                  onChange={(e) => setAgreedToSms(e.target.checked)}
                  style={{ position: "absolute", opacity: 0, width: 0, height: 0 }}
                />
                <div style={{
                  width: "20px",
                  height: "20px",
                  borderRadius: "4px",
                  border: `2px solid ${agreedToSms ? "#16a34a" : "#999999"}`,
                  backgroundColor: agreedToSms ? "#16a34a" : "transparent",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  transition: "all 0.2s"
                }}>
                  {agreedToSms && <Check style={{ width: "14px", height: "14px", color: "#ffffff" }} />}
                </div>
              </div>
              <span style={{ fontSize: "14px", color: "#333333", lineHeight: 1.5 }}>
                I agree to receive SMS text messages from Echo Podcasting FL. I have read and agree to the{' '}
                <Link href="/terms-of-service" style={{ color: "#16a34a", textDecoration: "underline" }}>Terms of Service</Link>
                {' '}and{' '}
                <Link href="/privacy-policy" style={{ color: "#16a34a", textDecoration: "underline" }}>Privacy Policy</Link>.
              </span>
            </label>

            <div style={{
              backgroundColor: "#f0f0f0",
              borderRadius: "8px",
              padding: "16px",
              marginBottom: "16px",
              border: "1px solid #dddddd"
            }}>
              <p style={{ fontSize: "14px", color: "#000000", lineHeight: 1.6, margin: 0 }}>
                <strong>SMS CONSENT:</strong> By clicking submit, I authorize <strong>Echo Podcasting FL</strong> to send me text messages regarding my <strong>bookings and inquiries</strong>. <strong>Message frequency varies.</strong> <strong>Message & data rates may apply.</strong> Reply <strong>STOP</strong> to opt out or <strong>HELP</strong> for help. View{' '}
                <Link href="/privacy-policy" style={{ color: "#16a34a", textDecoration: "underline" }}>Privacy Policy</Link>
                {' '}&{' '}
                <Link href="/terms-of-service" style={{ color: "#16a34a", textDecoration: "underline" }}>Terms</Link>.
              </p>
            </div>

            <button
              type="submit"
              disabled={!canSubmit}
              style={{
                width: "100%",
                padding: "14px",
                borderRadius: "8px",
                fontWeight: "bold",
                fontSize: "16px",
                color: "#ffffff",
                backgroundColor: canSubmit ? "#16a34a" : "#cccccc",
                border: "none",
                cursor: canSubmit ? "pointer" : "not-allowed",
                transition: "background-color 0.2s"
              }}
              data-testid="button-submit"
            >
              {isSubmitting ? "Sending..." : "Submit"}
            </button>
          </form>
        )}

        <div style={{ marginTop: "40px", paddingTop: "24px", borderTop: "1px solid #dddddd", display: "flex", alignItems: "center", justifyContent: "center", gap: "16px" }}>
          <Link href="/privacy-policy" style={{ fontSize: "14px", color: "#666666", textDecoration: "none" }}>
            Privacy Policy
          </Link>
          <span style={{ color: "#cccccc" }}>|</span>
          <Link href="/terms-of-service" style={{ fontSize: "14px", color: "#666666", textDecoration: "none" }}>
            Terms of Service
          </Link>
        </div>
      </div>
    </div>
  );
}
