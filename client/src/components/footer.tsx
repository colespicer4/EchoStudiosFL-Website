import { Instagram, Linkedin } from "lucide-react";
import storefront from "@assets/new-storefront_1769375793174.png";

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
                className="w-full h-[200px] object-cover"
              />
              <div className="absolute bottom-3 left-3 bg-emerald-600 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg">
                Free Parking in Front
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/5 text-center">
          <p className="text-gray-500 text-sm">
            © 2026 Echo Studios FL. All rights reserved.
          </p>
        </div>
      </div>

      {/* FIXED MOBILE ACTION BAR - STACKED */}
      <div className="fixed bottom-0 left-0 w-full z-[100] px-4 pb-6 pt-4 bg-black/95 backdrop-blur-xl border-t border-white/10 flex flex-col gap-3 md:hidden shadow-2xl">
        
        {/* TOP BUTTON: CALL STUDIO (INVERTED) */}
        <a 
          href="tel:5616742771"
          className="w-full py-3 bg-white text-green-900 font-bold text-center rounded-full uppercase tracking-wider shadow-md active:scale-95 transition-transform flex items-center justify-center gap-2"
        >
          <span>📞</span> Call Studio
        </a>

        {/* BOTTOM BUTTON: BOOK SESSION (GREEN) */}
        <button 
          onClick={() => document.getElementById('calculator')?.scrollIntoView({ behavior: 'smooth' })}
          className="w-full py-3 bg-green-600 text-white font-bold text-center rounded-full uppercase tracking-wider shadow-lg shadow-green-900/50 active:scale-95 transition-transform flex items-center justify-center gap-2"
        >
          <span>📅</span> Book A Session
        </button>

      </div>
    </footer>
  );
}
