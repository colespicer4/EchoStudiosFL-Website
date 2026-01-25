import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Calendar, Menu, X } from "lucide-react";

const navLinks = [
  { label: "The Studio", target: "studio-specs-heading" },
  { label: "Editing & Clips", target: "recent-wins-heading" },
  { label: "Pricing", target: "calculator" },
  { label: "FAQ", target: "faq-heading" },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (targetId: string) => {
    const element = document.getElementById(targetId);
    element?.scrollIntoView({ behavior: 'smooth' });
    setMobileMenuOpen(false);
  };

  const scrollToCalculator = () => {
    const calculator = document.getElementById('calculator');
    calculator?.scrollIntoView({ behavior: 'smooth' });
    setMobileMenuOpen(false);
  };

  return (
    <>
      <nav className="fixed top-0 left-0 w-full z-50 bg-black/80 backdrop-blur-md border-b border-white/10">
        <div className="container mx-auto px-4 h-16 md:h-20 flex items-center justify-between">
          <a 
            href="#" 
            onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            className="flex flex-col items-start justify-center hover:opacity-80 transition-opacity"
          >
            <span className="font-black text-xl md:text-2xl uppercase tracking-tighter leading-none text-white">
              ECHO STUDIOS
            </span>
            <span className="text-[10px] md:text-xs font-medium text-gray-400 uppercase tracking-[0.2em] leading-none mt-1">
              BOCA RATON, FL
            </span>
          </a>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.target}
                onClick={() => scrollToSection(link.target)}
                className="relative text-sm font-medium text-gray-400 hover:text-white transition-colors duration-200 group"
              >
                <span className="relative z-10">{link.label}</span>
                <span className="absolute inset-0 -mx-3 -my-2 rounded-full bg-emerald-500/0 group-hover:bg-emerald-500/10 transition-all duration-200 blur-sm" />
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            {/* CALL STUDIO BUTTON (Desktop & Mobile Optimized) */}
            <a 
              href="tel:5616742771" 
              className="mr-3 flex items-center justify-center px-4 py-2 rounded-full border border-white/30 text-white hover:bg-white hover:text-black transition-all text-sm font-bold uppercase tracking-wide"
            >
              <span className="md:hidden text-lg">📞</span>
              <span className="hidden md:inline">Call Studio</span>
            </a>

            <Button
              onClick={scrollToCalculator}
              className="bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-500 hover:to-emerald-600 text-white px-4 md:px-6 py-2 h-auto text-sm font-display font-bold tracking-wider rounded-full border border-emerald-400/20 flex items-center gap-2"
            >
              <span className="hidden sm:inline">Book Now</span>
              <Calendar className="w-4 h-4" />
            </Button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-white hover:text-emerald-400 transition-colors"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="fixed top-16 left-0 w-full z-40 bg-black/90 backdrop-blur-lg border-b border-white/10 overflow-hidden md:hidden"
          >
            <div className="container mx-auto px-4 py-6 flex flex-col gap-4">
              {navLinks.map((link, index) => (
                <motion.button
                  key={link.target}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  onClick={() => scrollToSection(link.target)}
                  className="text-left text-lg font-medium text-gray-300 hover:text-emerald-400 transition-colors py-2 border-b border-white/5"
                >
                  {link.label}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
