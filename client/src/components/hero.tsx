import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Calendar, Play, Phone } from "lucide-react";
import videoBgDesktop from "@assets/Colson_Echo_Website_4K_1769143360178.mp4";
import videoBgMobile from "@assets/Colson_Echo_Website_Vertical_4K_(1)_(1)_1769317458432.mp4";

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
        {/* Background Video - Desktop */}
        <div className="absolute inset-0 z-0 hidden md:block">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover"
            aria-label="Echo Studios podcast recording studio in Boca Raton FL"
            title="Professional Podcast Studio Equipment in Boca Raton"
          >
            <source src={videoBgDesktop} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>

        {/* Background Video - Mobile */}
        <div className="absolute inset-0 z-0 block md:hidden">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-screen object-cover"
            aria-label="Echo Studios podcast recording studio in Boca Raton FL - Mobile View"
            title="Professional Podcast Studio Equipment in Boca Raton"
          >
            <source src={videoBgMobile} type="video/mp4" />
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
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-[800] text-white tracking-tight drop-shadow-lg mb-6 font-display leading-tight">
              We Film & Edit It Just Like You See Online.
            </h1>
            
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.3 }}
              className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto mb-10 font-sans leading-relaxed"
            >
              The one-stop shop for business professionals and creators. We handle everything from recording to viral clips.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Button
                onClick={scrollToCalculator}
                className="bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-500 hover:to-emerald-600 text-white px-8 py-6 h-auto font-display font-bold tracking-widest shadow-2xl group transition-all duration-300 flex items-center gap-3 border border-emerald-400/20"
              >
                <span>BOOK A SESSION</span>
                <Calendar className="w-5 h-5 group-hover:rotate-12 transition-transform" />
              </Button>
              <Button
                onClick={scrollToViralVault}
                variant="outline"
                className="bg-transparent border-white/30 hover:bg-white/10 hover:border-white/50 text-white px-8 py-6 h-auto font-display font-bold tracking-widest group transition-all duration-300 flex items-center gap-3"
              >
                <span>SEE OUR EDITING</span>
                <Play className="w-5 h-5 group-hover:scale-110 transition-transform" />
              </Button>
            </motion.div>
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

      {/* Sticky Mobile Action Bar */}
      <div className="fixed bottom-0 left-0 w-full z-50 block md:hidden">
        <div className="bg-black/90 backdrop-blur-md border-t border-white/10 px-4 py-3">
          <div className="flex items-center gap-3">
            <a
              href="tel:5616742771"
              className="flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-full border border-white/20 text-white font-display font-bold tracking-wider text-sm hover:bg-white/10 transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span>Call Studio</span>
            </a>
            <button
              onClick={scrollToCalculator}
              className="flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-full bg-gradient-to-r from-emerald-600 to-emerald-700 text-white font-display font-bold tracking-wider text-sm"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Now</span>
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
