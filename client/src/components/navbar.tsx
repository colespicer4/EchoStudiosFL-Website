import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Calendar, Menu, X } from "lucide-react";
import { Link, useLocation } from "wouter";

declare global {
  interface Window {
    report_call?: (url: string) => boolean;
  }
}

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Studio", href: "/#studio", isAnchor: true },
  { label: "Pricing", href: "/#calculator", isAnchor: true },
  { label: "Remote Editing", href: "/#remote-editing", isAnchor: true },
  { label: "Work", href: "/work" },
  { label: "Blog", href: "/blog" },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [location] = useLocation();

  const handleNavClick = (href: string, isAnchor?: boolean) => {
    setMobileMenuOpen(false);
    
    if (isAnchor && href.includes('#')) {
      const [path, anchor] = href.split('#');
      if (location === path || (path === '/' && location === '/') || (path === '' && location === '/')) {
        setTimeout(() => {
          const element = document.getElementById(anchor);
          element?.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      } else {
        window.location.href = href;
      }
    }
  };

  const scrollToCalculator = () => {
    if (location === '/') {
      const calculator = document.getElementById('calculator');
      calculator?.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.location.href = '/#calculator';
    }
    setMobileMenuOpen(false);
  };

  return (
    <>
      <nav className="fixed top-0 left-0 w-full z-50 bg-black/80 backdrop-blur-md border-b border-white/10">
        <div className="container mx-auto px-4 h-16 md:h-20 flex items-center justify-between">
          <Link 
            href="/"
            className="flex items-center gap-2.5 hover:opacity-80 transition-opacity"
          >
            <img 
              src="/nav-logo.png" 
              alt="Echo Studios Logo" 
              className="h-[35px] md:h-[45px] w-auto"
            />
            <div className="flex flex-col items-start justify-center">
              <span className="font-black text-xl md:text-2xl uppercase tracking-tighter leading-none text-white">
                ECHO STUDIOS
              </span>
              <span className="text-[10px] md:text-xs font-medium text-gray-400 uppercase tracking-[0.2em] leading-none mt-1">
                BOCA RATON, FL
              </span>
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              link.isAnchor ? (
                <button
                  key={link.href}
                  onClick={() => handleNavClick(link.href, true)}
                  className="nav-link relative text-sm font-medium text-white transition-all duration-200 group hover:text-emerald-400"
                  style={{ textShadow: '0 0 10px rgba(255,255,255,0.3)' }}
                >
                  <span className="relative z-10">{link.label}</span>
                  <span className="absolute inset-0 -mx-3 -my-2 rounded-full bg-emerald-500/0 group-hover:bg-emerald-500/20 transition-all duration-200 blur-sm" />
                </button>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  className="nav-link relative text-sm font-medium text-white transition-all duration-200 group hover:text-emerald-400"
                  style={{ textShadow: '0 0 10px rgba(255,255,255,0.3)' }}
                >
                  <span className="relative z-10">{link.label}</span>
                  <span className="absolute inset-0 -mx-3 -my-2 rounded-full bg-emerald-500/0 group-hover:bg-emerald-500/20 transition-all duration-200 blur-sm" />
                </Link>
              )
            ))}
          </div>

          <div className="flex items-center gap-3">
            <a 
              href="tel:5616742771" 
              onClick={() => {
                if (typeof window.report_call === 'function') {
                  window.report_call("tel:5616742771");
                }
              }}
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
                link.isAnchor ? (
                  <motion.button
                    key={link.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    onClick={() => handleNavClick(link.href, true)}
                    className="text-left text-lg font-medium text-white hover:text-emerald-400 transition-colors py-2 border-b border-white/5"
                    style={{ textShadow: '0 0 10px rgba(255,255,255,0.3)' }}
                  >
                    {link.label}
                  </motion.button>
                ) : (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="block text-lg font-medium text-white hover:text-emerald-400 transition-colors py-2 border-b border-white/5"
                      style={{ textShadow: '0 0 10px rgba(255,255,255,0.3)' }}
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                )
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
