import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Calendar } from "lucide-react";
import heroVideoDesktop from "@assets/Colson_Echo_Website_V2_(1)_1769749923395.mp4";
import heroVideoMobile from "@assets/hero-mobile.mp4";

export default function Hero() {
  const scrollToCalculator = () => {
    const calculator = document.getElementById('calculator');
    calculator?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToViralVault = () => {
    const viralVault = document.getElementById('recent-wins-heading');
    viralVault?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <div className="relative w-full h-screen overflow-hidden flex items-center justify-center">
        {/* Background Video - Desktop (hidden on mobile) */}
        <div className="absolute inset-0 z-0 hidden md:block">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover object-center"
            aria-label="Echo Studios podcast recording studio in Boca Raton FL"
            title="Professional Podcast Studio Equipment in Boca Raton"
          >
            <source src={heroVideoDesktop} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>

        {/* Background Video - Mobile (hidden on desktop) */}
        <div className="absolute inset-0 z-0 block md:hidden">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover object-center"
            aria-label="Echo Studios podcast recording studio in Boca Raton FL - Mobile"
            title="Professional Podcast Studio Equipment in Boca Raton"
          >
            <source src={heroVideoMobile} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>

        {/* Dark Overlay - 60% opacity for better text readability */}
        <div className="absolute inset-0 bg-black/60 z-10" />

        {/* Content - Centered, Upper Half */}
        <main className="absolute inset-0 z-20 flex flex-col justify-start items-center h-full text-center px-4 pt-32 md:pt-40" role="main">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col items-center"
          >
            <h1 className="text-2xl sm:text-4xl md:text-6xl font-black text-white tracking-wide drop-shadow-lg mb-6 font-display leading-tight uppercase px-2">
              FULL-SERVICE PODCAST & CONTENT STUDIO
            </h1>
            
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.3 }}
              className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto font-sans leading-relaxed"
            >
              Filming and editing just like you see it online.
            </motion.p>
          </motion.div>
        </main>

        {/* Scroll Indicator */}
        <motion.div 
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-20"
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
        >
          <div className="w-[1px] h-16 bg-gradient-to-b from-transparent via-platinum/40 to-transparent" />
        </motion.div>
      </div>

      {/* Floating Action Button */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ 
          type: "spring",
          stiffness: 260,
          damping: 20,
          delay: 1.2 
        }}
        className="fixed bottom-6 right-6 z-50 md:bottom-10 md:right-10"
      >
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          animate={{
            boxShadow: ["0px 0px 0px rgba(16, 185, 129, 0)", "0px 0px 20px rgba(16, 185, 129, 0.4)", "0px 0px 0px rgba(16, 185, 129, 0)"]
          }}
          transition={{
            boxShadow: {
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }
          }}
        >
          <Button
            onClick={scrollToCalculator}
            className="bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-500 hover:to-emerald-600 text-white rounded-full px-8 py-7 h-auto font-display font-bold tracking-widest shadow-2xl backdrop-blur-sm group transition-all duration-300 flex items-center gap-3 border border-emerald-400/20"
          >
            <span>BOOK A SESSION</span>
            <Calendar className="w-5 h-5 group-hover:rotate-12 transition-transform" />
          </Button>
        </motion.div>
      </motion.div>

    </>
  );
}
