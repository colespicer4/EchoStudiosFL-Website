import { motion } from "framer-motion";
import { Camera, Mic, Zap, Monitor } from "lucide-react";
import Hero from "@/components/hero";
import { Progress } from "@/components/ui/progress";

// Importing videos from attached_assets
import reel1 from "@assets/web_1_1769230874082.mp4";
import reel2 from "@assets/web_2_1769230874082.mp4";
import reel3 from "@assets/web_3_1769230874083.mp4";
import reel4 from "@assets/web_4_1769230874083.mp4";
import reel5 from "@assets/web5_1769230874084.mp4";
import reel6 from "@assets/web_6_1769230874084.mp4";

const reels = [
  { id: 1, src: reel1, badge: "Lead Gen" },
  { id: 2, src: reel2, badge: "Viral" },
  { id: 3, src: reel3, badge: "Lead Gen" },
  { id: 4, src: reel4, badge: "Viral" },
  { id: 5, src: reel5, badge: "Lead Gen" },
  { id: 6, src: reel6, badge: "Viral" },
];

const specs = [
  { icon: Camera, title: "5-Angle 4K Setup" },
  { icon: Mic, title: "Broadcast Audio" },
  { icon: Zap, title: "Live Switching" },
  { icon: Monitor, title: "Teleprompter Available" },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-blue-600/30">
      <Hero />
      
      {/* Viral Vault Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-extrabold text-white text-center mb-16 font-display tracking-tight">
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
                  <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest bg-blue-600 text-white shadow-lg`}>
                    {reel.badge}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Studio Specs Section */}
      <section className="py-24 bg-[#111] border-y border-white/5">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-xs font-display font-semibold tracking-[0.5em] text-blue-500 uppercase mb-12">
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
        <div className="max-w-4xl w-full text-center space-y-12">
          <div className="space-y-4">
            <h2 className="text-4xl md:text-5xl font-extrabold text-ice-white tracking-tight">
              Package Calculator
            </h2>
            <p className="text-platinum/60 text-lg tracking-wide uppercase">
              Configure your production workflow
            </p>
          </div>

          <div className="bg-card p-8 border border-white/5 space-y-8 shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-blue-600 to-transparent opacity-50" />
            
            <div className="space-y-4">
              <div className="flex justify-between text-sm font-medium text-platinum">
                <span>Configuration Progress</span>
                <span className="text-blue-500">45%</span>
              </div>
              <Progress value={45} className="h-1 bg-white/5" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
              <div className="p-6 border border-white/5 bg-white/[0.02] space-y-2">
                <h3 className="text-blue-500 font-bold uppercase text-xs tracking-widest">Selected Tier</h3>
                <p className="text-ice-white text-xl font-medium">Professional Studio</p>
              </div>
              <div className="p-6 border border-white/5 bg-white/[0.02] space-y-2">
                <h3 className="text-blue-500 font-bold uppercase text-xs tracking-widest">Monthly Credits</h3>
                <p className="text-ice-white text-xl font-medium">4 Sessions / Month</p>
              </div>
            </div>

            <div className="pt-8 text-center">
              <p className="text-platinum/40 italic">Calculator logic and inputs coming in the next iteration.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
