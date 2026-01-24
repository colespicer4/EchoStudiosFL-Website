import { useState } from "react";
import { motion } from "framer-motion";
import { Camera, Mic, Zap, Monitor } from "lucide-react";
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
  { id: 7, src: reel7, badge: "LEAD GEN", badgeColor: "bg-green-600" },
  { id: 1, src: reel1, badge: "VIRAL", badgeColor: "bg-blue-600" },
  { id: 2, src: reel2, badge: "TRENDING", badgeColor: "bg-blue-600" },
  { id: 3, src: reel3, badge: "VIRAL", badgeColor: "bg-blue-600" },
  { id: 4, src: reel4, badge: "TRENDING", badgeColor: "bg-blue-600" },
  { id: 5, src: reel5, badge: "VIRAL", badgeColor: "bg-blue-600" },
  { id: 6, src: reel6, badge: "TRENDING", badgeColor: "bg-blue-600" },
];

const specs = [
  { icon: Camera, title: "5-Angle 4K Setup" },
  { icon: Mic, title: "Broadcast Audio" },
  { icon: Zap, title: "Live Switching" },
  { icon: Monitor, title: "Teleprompter Available" },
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
    <div className="min-h-screen bg-background text-foreground selection:bg-blue-600/30">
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
                className="flex-none w-[280px] md:w-[320px] aspect-[9/16] relative snap-center group"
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

      {/* Studio Specs Section */}
      <section className="py-24 bg-[#111] border-y border-white/5" aria-labelledby="studio-specs-heading">
        <div className="container mx-auto px-4 text-center">
          <h2 id="studio-specs-heading" className="text-xs font-display font-semibold tracking-[0.5em] text-blue-500 uppercase mb-12">
            STUDIO SPECS
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            {specs.map((spec, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex flex-col items-center gap-4"
              >
                <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center border border-white/10 text-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.1)]">
                  <spec.icon className="w-6 h-6" />
                </div>
                <h3 className="text-ice-white font-medium text-sm md:text-base tracking-wide">
                  {spec.title}
                </h3>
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
            <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-blue-600 to-transparent opacity-50" />
            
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
