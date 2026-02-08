import { useEffect } from "react";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import SEOHead from "@/components/seo-head";

export default function PrivacyPolicy() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-emerald-600/30">
      <SEOHead
        title="Privacy Policy | Echo Studios"
        description="Privacy Policy for Echo Studios. Learn how we handle your personal information."
        canonicalPath="/privacy-policy"
      />
      <Navbar />

      <main className="pt-24 md:pt-32 pb-24">
        <div className="container mx-auto px-4 max-w-3xl">
          <h1 className="text-3xl md:text-4xl font-display font-bold text-white mb-8">
            Privacy Policy for Echo Studios
          </h1>
          <div className="space-y-6 text-gray-300 leading-relaxed">
            <p>
              We respect your privacy. We collect your name, phone number, and email solely to communicate with you about your studio inquiries and bookings.
            </p>
            <p>
              No mobile information will be shared with third parties/affiliates for marketing/promotional purposes. All the above categories exclude text messaging originator opt-in data and consent; this information will not be shared with any third parties.
            </p>
            <p>
              By providing your phone number, you agree to receive text messages from us. Message and data rates may apply. Message frequency varies. Reply STOP to opt out.
            </p>
            <p>
              <strong className="text-white">Mobile Information:</strong> No mobile information will be shared with third parties or affiliates for marketing or promotional purposes. All the above categories exclude text messaging originator opt-in data and consent; this information will not be shared with any third parties.
            </p>
            <p>
              <strong className="text-white">Cookies & Tracking:</strong> We use cookies solely to improve website functionality and user experience. We do not use cookies for third-party targeted advertising.
            </p>
            <p>
              <strong className="text-white">Data Security:</strong> We implement standard security measures (SSL encryption and secure servers) to protect your personal information from unauthorized access.
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
