import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import videoBg from "@assets/Colson_Echo_Website_4K_1769143360178.mp4";

export default function Hero() {
  return (
    <div className="relative w-full h-screen overflow-hidden flex items-center justify-center">
      {/* Background Video */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
        >
          <source src={videoBg} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        {/* Dark Overlay - 60% opacity */}
        <div className="absolute inset-0 bg-black/60 z-10" />
      </div>

      {/* Content */}
      <div className="relative z-20 container mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col items-center"
        >
          <h1 className="text-6xl md:text-8xl font-[800] text-ice-white tracking-tight drop-shadow-lg mb-2 uppercase font-display">
            Echo Studios
          </h1>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="text-xs md:text-sm font-display font-semibold tracking-[0.5em] text-gray-300 uppercase mb-10"
          >
            FULL-SERVICE PODCAST & CONTENT STUDIO
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
            className="flex flex-col items-center gap-1 text-platinum/80 text-lg md:text-xl font-light mb-12 font-sans"
          >
            <p>Filming • Editing • Publishing</p>
            <p className="text-base md:text-lg opacity-60">All content delivered ready to post.</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.7 }}
          >
            <Button 
              size="lg" 
              className="bg-blue-600 hover:bg-blue-700 text-white border-0 text-sm tracking-[0.15em] uppercase font-bold px-12 py-7 h-auto rounded-none transition-all duration-300 hover:scale-105 shadow-xl active:scale-95 font-display"
              onClick={() => {
                const calculator = document.getElementById('calculator');
                calculator?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Build Your Package
            </Button>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-20"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
      >
        <div className="w-[1px] h-16 bg-gradient-to-b from-transparent via-platinum/40 to-transparent" />
      </motion.div>
    </div>
  );
}
