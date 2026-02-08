import { useEffect } from "react";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import SEOHead from "@/components/seo-head";

export default function TermsOfService() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-emerald-600/30">
      <SEOHead
        title="Terms of Service | Echo Studios"
        description="Terms of Service for Echo Studios. Review our standard terms for video and podcast recording services."
        canonicalPath="/terms-of-service"
      />
      <Navbar />

      <main className="pt-24 md:pt-32 pb-24">
        <div className="container mx-auto px-4 max-w-3xl">
          <h1 className="text-3xl md:text-4xl font-display font-bold text-white mb-8">
            Terms of Service
          </h1>
          <div className="space-y-6 text-gray-300 leading-relaxed">
            <p>
              By using our website and submitting your information, you agree to our standard terms. We provide video and podcast recording services. All bookings are subject to studio availability.
            </p>
            <p>
              <strong className="text-white">SMS Messaging:</strong> By submitting our contact form, you consent to receive SMS communications from Echo Studios regarding your inquiry. You can opt-out at any time by replying STOP.
            </p>
            <ul className="list-disc list-inside space-y-2">
              <li>Carrier Liability: Carriers are not liable for delayed or undelivered messages.</li>
              <li>Age Requirement: By using this service, you represent that you are at least 18 years of age.</li>
              <li>Message & Data Rates: Standard message and data rates may apply to all SMS communications.</li>
            </ul>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
