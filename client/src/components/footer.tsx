import { Instagram, Linkedin } from "lucide-react";
import { Link } from "wouter";
import storefront from "@assets/new-storefront_1769375793174.png";

declare global {
  interface Window {
    report_call?: (url: string) => boolean;
  }
}

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="bg-[#050505] border-t border-white/5 py-16 pb-24 md:pb-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-8">
          <div className="space-y-8">
            <h3 className="text-xs font-display font-semibold tracking-[0.5em] text-emerald-500 uppercase">
              Connect With Us
            </h3>
            
            <div className="space-y-4">
              <a 
                href="tel:5616742771" 
                onClick={() => {
                  if (typeof window.report_call === 'function') {
                    window.report_call("tel:5616742771");
                  }
                }}
                className="block text-lg text-gray-300 hover:text-white transition-colors"
              >
                561-674-2771
              </a>
              <a 
                href="mailto:info@echostudiosfl.com" 
                className="block text-lg text-gray-300 hover:text-white transition-colors"
              >
                info@echostudiosfl.com
              </a>
              <p className="text-gray-500 text-sm">
                811 N Federal Hwy, Boca Raton, FL 33432
              </p>
            </div>

            <div className="flex items-center gap-6">
              <a 
                href="https://www.instagram.com/echostudiosfl/?hl=en" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-white hover:text-emerald-500 transition-colors duration-200"
                aria-label="Instagram"
              >
                <Instagram className="w-6 h-6" />
              </a>
              <a 
                href="https://www.linkedin.com/company/echo-studios-fl/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-white hover:text-emerald-500 transition-colors duration-200"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-6 h-6" />
              </a>
              <a 
                href="https://www.tiktok.com/@echostudiosfl1" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-white hover:text-emerald-500 transition-colors duration-200"
                aria-label="TikTok"
              >
                <TikTokIcon className="w-6 h-6" />
              </a>
            </div>
          </div>

          <div className="space-y-4">
            <div className="rounded-lg overflow-hidden border border-white/10">
              <iframe
                src="https://maps.google.com/maps?q=811+N+Federal+Hwy,+Boca+Raton,+FL+33432&t=&z=15&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="200"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Echo Studios Location Map"
                className="grayscale hover:grayscale-0 transition-all duration-500"
              />
            </div>

            <div className="relative rounded-lg overflow-hidden border border-white/10">
              <img
                src={storefront}
                alt="Echo Studios storefront in Boca Raton"
                loading="lazy"
                className="w-full h-[200px] object-cover"
              />
              <div className="absolute bottom-3 left-3 bg-emerald-600 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg">
                Free Parking in Front
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/5 text-center space-y-3">
          <div className="flex items-center justify-center gap-4">
            <Link href="/privacy-policy" className="text-gray-500 text-sm hover:text-gray-300 transition-colors">
              Privacy Policy
            </Link>
            <span className="text-gray-700">|</span>
            <Link href="/terms-of-service" className="text-gray-500 text-sm hover:text-gray-300 transition-colors">
              Terms of Service
            </Link>
          </div>
          <p className="text-gray-500 text-sm">
            © 2026 Echo Studios FL. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
