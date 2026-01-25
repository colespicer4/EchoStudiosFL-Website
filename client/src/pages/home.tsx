import { useState } from "react";
import { motion } from "framer-motion";
import { Camera, Mic, Users, Monitor, Globe, Car } from "lucide-react";

// Studio tour media
import studio1 from "@assets/Studio1_1769317163656.png";
import studio2 from "@assets/Studio_2_1769317163656.png";
import studio3 from "@assets/Studio3_1769317163656.jpg";
import tour1 from "@assets/tour1_1769317163656.MOV";
import tour2 from "@assets/tour2_1769317163657.MOV";
import tour3 from "@assets/tour3_1769317163657.MOV";
import Hero from "@/components/hero";
import Calculator from "@/components/calculator";
import BookingForm from "@/components/booking-form";

// Importing videos from attached_assets
import reel1 from "@assets/web_1_1769230874082.mp4";
import reel2 from "@assets/web_2_1769230874082.mp4";
import reel3 from "@assets/web_3_1769230874083.mp4";
import reel4 from "@assets/web_4_1769230874083.mp4";
import reel5 from "@assets/web5_1769230874084.mp4";
import reel6 from "@assets/web_6_1769230874084.mp4";
import reel7 from "@assets/web_7_1769281003708.mp4";

const reels = [
  { id: 7, src: reel7, badge: "LEAD GEN", badgeColor: "bg-emerald-600" },
  { id: 1, src: reel1, badge: "VIRAL", badgeColor: "bg-emerald-600" },
  { id: 2, src: reel2, badge: "TRENDING", badgeColor: "bg-emerald-600" },
  { id: 3, src: reel3, badge: "VIRAL", badgeColor: "bg-emerald-600" },
  { id: 4, src: reel4, badge: "TRENDING", badgeColor: "bg-emerald-600" },
  { id: 5, src: reel5, badge: "VIRAL", badgeColor: "bg-emerald-600" },
  { id: 6, src: reel6, badge: "TRENDING", badgeColor: "bg-emerald-600" },
];

const specs = [
  { icon: Camera, title: "Five 4K Camera Angles" },
  { icon: Mic, title: "Pro Audio" },
  { icon: Users, title: "4-Person Capacity" },
  { icon: Monitor, title: "Teleprompter Available" },
  { icon: Globe, title: "Virtual Video Guests" },
  { icon: Car, title: "Storefront Parking" },
];

const studioMedia = [
  { id: 1, type: "image", src: studio1, alt: "Echo Studios podcast recording space with premium seating" },
  { id: 2, type: "video", src: tour1, alt: "Studio tour video" },
  { id: 3, type: "image", src: studio2, alt: "Echo Studios lounge area with professional microphones" },
  { id: 4, type: "video", src: tour2, alt: "Studio equipment tour" },
  { id: 5, type: "image", src: studio3, alt: "Echo Studios control room with 4K camera setup" },
  { id: 6, type: "video", src: tour3, alt: "Behind the scenes studio tour" },
];

export default function Home() {
  const [showBookingForm, setShowBookingForm] = useState(false);
  const [bookingConfig, setBookingConfig] = useState<{
    packageType: string;
    sessionCount: number;
    addOns: string[];
    totalPrice: number;
  } | null>(null);

  const handleBookNow = (config: {
    packageType: string;
    sessionCount: number;
    addOns: string[];
    totalPrice: number;
  }) => {
    setBookingConfig(config);
    setShowBookingForm(true);
  };

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-emerald-600/30">
      <Hero />
      
      {/* Viral Vault Section */}
      <section className="py-24 bg-background" aria-labelledby="recent-wins-heading">
        <div className="container mx-auto px-4">
          <h2 id="recent-wins-heading" className="text-4xl md:text-5xl font-extrabold text-white text-center mb-16 font-display tracking-tight">
            RECENT WINS
          </h2>
          
          <div className="flex gap-4 overflow-x-auto pb-8 no-scrollbar snap-x snap-mandatory">
            {reels.map((reel) => (
              <div 
                key={reel.id} 
                className="flex-none w-[280px] md:w-[320px] aspect-[9/16] relative snap-center group shadow-[0_0_20px_rgba(16,185,129,0.1)] hover:shadow-[0_0_30px_rgba(16,185,129,0.2)] transition-shadow duration-300"
              >
                <video
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover rounded-xl border border-gray-800 transition-transform duration-500 group-hover:scale-[1.02]"
                >
                  <source src={reel.src} type="video/mp4" />
                </video>
                <div className="absolute top-4 left-4">
                  <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${reel.badgeColor} text-white shadow-lg`}>
                    {reel.badge}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Studio Specs Section - Visual Tour */}
      <section className="py-24 bg-[#111] border-y border-white/5" aria-labelledby="studio-specs-heading">
        <div className="container mx-auto px-4">
          <h2 id="studio-specs-heading" className="text-xs font-display font-semibold tracking-[0.5em] text-emerald-500 uppercase mb-12 text-center">
            THE STUDIO
          </h2>
          
          {/* Specs Icon Bar */}
          <div className="grid grid-cols-3 md:grid-cols-6 gap-6 md:gap-8 mb-16 max-w-4xl mx-auto">
            {specs.map((spec, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex flex-col items-center gap-3"
              >
                <div className="w-14 h-14 rounded-full bg-white/5 flex items-center justify-center border border-emerald-500/20 text-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.15)]">
                  <spec.icon className="w-5 h-5" />
                </div>
                <h3 className="text-ice-white font-medium text-xs md:text-sm tracking-wide text-center max-w-[100px]">
                  {spec.title}
                </h3>
              </motion.div>
            ))}
          </div>

          {/* Media Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
            {studioMedia.map((media, index) => (
              <motion.div
                key={media.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="aspect-[4/3] overflow-hidden rounded-2xl border border-gray-800 group"
              >
                {media.type === "image" ? (
                  <img
                    src={media.src}
                    alt={media.alt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                ) : (
                  <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover"
                    aria-label={media.alt}
                  >
                    <source src={media.src} type="video/mp4" />
                  </video>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Calculator Section */}
      <div id="calculator" className="min-h-screen flex flex-col items-center justify-center bg-background border-t border-white/5 px-4 py-24">
        <div className="max-w-5xl w-full">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-4xl md:text-5xl font-extrabold text-ice-white tracking-tight">
              {showBookingForm ? "Complete Your Booking" : "Package Calculator"}
            </h2>
            <p className="text-platinum/60 text-lg tracking-wide uppercase">
              {showBookingForm ? "Just a few details to get started" : "Configure your production workflow"}
            </p>
          </div>

          <div className="bg-card p-8 md:p-12 border border-white/5 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-emerald-600 to-transparent opacity-50" />
            
            {showBookingForm && bookingConfig ? (
              <BookingForm 
                config={bookingConfig} 
                onBack={() => setShowBookingForm(false)} 
              />
            ) : (
              <Calculator onBookNow={handleBookNow} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
