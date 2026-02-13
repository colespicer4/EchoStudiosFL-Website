import { useState, useEffect, useRef, useCallback } from "react";
import { motion } from "framer-motion";
import { Camera, Mic, Users, Monitor, Globe, Car, Layers } from "lucide-react";
import SEOHead from "@/components/seo-head";

declare global {
  interface Window {
    report_call?: (url: string) => boolean;
  }
}
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "Can you edit the videos to look like the viral clips I see online?",
    answer: "Yes. We are a Full-Service Agency specializing in high-retention Reels and Shorts. We can replicate any editing style you see online—just provide us with 'style links' (examples of what you like), and we will match that exact style for your brand."
  },
  {
    question: "How do I get my files?",
    answer: "We deliver everything digitally via Google Drive. You will receive a secure link to your raw files immediately after the session. We recommend downloading them to your local drive within 30 days."
  },
  {
    question: "Is there parking at the studio?",
    answer: "Yes! We have dedicated, free storefront parking right in front of our door. No parking garages or long walks with equipment."
  },
  {
    question: "How many people fit in the studio?",
    answer: "The set is designed to comfortably seat up to 4 people on camera. We can also accommodate virtual guests via video call."
  },
  {
    question: "Do I need to pay a deposit?",
    answer: "Yes. A $100 deposit is required to lock in your date and time. This deposit is non-refundable for cancellations made within 24 hours of your scheduled session. The remaining balance is due immediately upon completion of your recording."
  },
  {
    question: "What is the turnaround time for edits?",
    answer: "For most sessions, raw files are sent immediately. Edited social clips and full episodes are typically delivered within 3-5 business days."
  },
  {
    question: "Do you offer teleprompters?",
    answer: "Yes, we have a teleprompter available. If you have a script, please email it to us beforehand or bring it on a USB drive."
  },
  {
    question: "Do you offer packages with BOTH Podcast Episodes and Clips?",
    answer: "Yes! Most of our clients do both. You can build a 'Hybrid' retainer that includes full episode editing plus 10-20 clips per month. Select 'Custom Style' in the calculator above to inquire about a hybrid setup."
  },
  {
    question: "Is the retainer customizable?",
    answer: "100%. If you need 2 episodes a month but 30 clips, or 8 episodes and zero clips, we can build it. Use the 'Custom' option to tell us exactly what you need."
  },
  {
    question: "Do you make the thumbnails?",
    answer: "Yes. For monthly clients, we design high-CTR thumbnails for every YouTube episode and cover art for audio platforms."
  },
  {
    question: "Can I book the studio now and pay for editing later?",
    answer: "Absolutely. Many clients book the 'Studio Only' first. After your session, we will send you the raw files, and you can let us know exactly which episodes or clips you want us to edit."
  }
];

// Studio tour media
import studio1 from "@assets/Studio1_1769317163656.png";
import studio2 from "@assets/Studio_2_1769317163656.png";
import studio3 from "@assets/Studio3_1769317163656.jpg";
import tour1 from "@assets/tour1_1769317163656.MOV";
import tour2 from "@assets/tour2_1769317163657.MOV";
import tour3 from "@assets/tour3_1769317163657.MOV";
import teleprompter from "@assets/teleprompter_1769488346524.jpg";
import greenscreenDemo from "@assets/greenscreen_demo_1769488430081.mp4";
import Hero from "@/components/hero";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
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
const reel8 = "/w clip 1.mp4";
const reel9 = "/w clip 2.mp4";

const reels = [
  { id: 7, src: reel7, badge: "LEAD GEN", badgeColor: "bg-emerald-600" },
  { id: 1, src: reel1, badge: "VIRAL", badgeColor: "bg-emerald-600" },
  { id: 8, src: reel8, badge: "VIRAL", badgeColor: "bg-emerald-600" },
  { id: 2, src: reel2, badge: "TRENDING", badgeColor: "bg-emerald-600" },
  { id: 3, src: reel3, badge: "VIRAL", badgeColor: "bg-emerald-600" },
  { id: 9, src: reel9, badge: "TRENDING", badgeColor: "bg-emerald-600" },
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
  { icon: Layers, title: "Green Screen Capabilities" },
];

const studioMedia = [
  { id: 1, type: "image", src: studio1, alt: "Echo Studios podcast recording space with premium seating" },
  { id: 2, type: "video", src: tour1, alt: "Studio tour video" },
  { id: 3, type: "image", src: studio2, alt: "Echo Studios lounge area with professional microphones" },
  { id: 4, type: "video", src: tour2, alt: "Studio equipment tour" },
  { id: 5, type: "image", src: studio3, alt: "Echo Studios control room with 4K camera setup" },
  { id: 6, type: "video", src: tour3, alt: "Behind the scenes studio tour" },
  { id: 7, type: "image", src: teleprompter, alt: "Professional Teleprompter" },
  { id: 8, type: "video", src: greenscreenDemo, alt: "Green Screen Demo" },
];

export default function Home() {
  const [showBookingForm, setShowBookingForm] = useState(false);
  const [bookingConfig, setBookingConfig] = useState<{
    packageType: string;
    sessionCount: number;
    addOns: string[];
    totalPrice: number;
  } | null>(null);
  const [reelsPlaying, setReelsPlaying] = useState(false);
  const [galleryPlaying, setGalleryPlaying] = useState(false);
  const reelsRef = useRef<HTMLDivElement>(null);
  const galleryRef = useRef<HTMLDivElement>(null);

  const handleVideoPlay = useCallback((section: 'reels' | 'gallery') => {
    if (section === 'reels') setReelsPlaying(true);
    else setGalleryPlaying(true);
  }, []);

  const handleVideoPause = useCallback((section: 'reels' | 'gallery') => {
    if (section === 'reels') setReelsPlaying(false);
    else setGalleryPlaying(false);
  }, []);

  // Handle hash scrolling when navigating from other pages
  useEffect(() => {
    const handleHashScroll = () => {
      const hash = window.location.hash;
      if (hash) {
        const targetId = hash.replace('#', '');
        const element = document.getElementById(targetId);
        if (element) {
          // Small delay to ensure DOM is fully rendered
          setTimeout(() => {
            element.scrollIntoView({ behavior: 'smooth' });
          }, 100);
        }
      }
    };

    // Run on initial load
    handleHashScroll();

    // Also listen for hash changes while on the page
    window.addEventListener('hashchange', handleHashScroll);
    return () => window.removeEventListener('hashchange', handleHashScroll);
  }, []);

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
      <SEOHead 
        title="Echo Studios | Podcast Studio & Video Production in Boca Raton, FL"
        description="Book professional podcast recording and video production in Boca Raton. 4K studio, podcast editing from $50, viral reels from $15. Retainer services available."
        canonicalPath="/"
      />
      <Navbar />
      <Hero />

      {/* Tech Specs Ticker */}
      <div className="bg-[#050505] h-20 overflow-hidden border-y border-white/5 flex items-center">
        <div className="ticker-track flex items-center gap-16 animate-ticker whitespace-nowrap">
          {[...Array(2)].map((_, i) => (
            <div key={i} className="flex items-center gap-16">
              <span className="text-gray-400 font-bold text-sm uppercase tracking-widest">SONY 4K MULTI-CAM SYSTEMS</span>
              <span className="text-emerald-600">•</span>
              <span className="text-gray-400 font-bold text-sm uppercase tracking-widest">BROADCAST DYNAMIC AUDIO</span>
              <span className="text-emerald-600">•</span>
              <span className="text-gray-400 font-bold text-sm uppercase tracking-widest">PROFESSIONAL ACOUSTIC TREATMENT</span>
              <span className="text-emerald-600">•</span>
              <span className="text-gray-400 font-bold text-sm uppercase tracking-widest">CINEMA-GRADE SOFT LIGHTING</span>
              <span className="text-emerald-600">•</span>
              <span className="text-gray-400 font-bold text-sm uppercase tracking-widest">LIVE SWITCHING CAPABILITY</span>
              <span className="text-emerald-600">•</span>
              <span className="text-gray-400 font-bold text-sm uppercase tracking-widest">4K POST-PRODUCTION WORKFLOW</span>
              <span className="text-emerald-600">•</span>
            </div>
          ))}
        </div>
      </div>
      
      {/* Viral Vault Section - Infinite Marquee */}
      <section id="services" className="py-24 bg-background" aria-labelledby="recent-wins-heading">
        <div id="portfolio"></div>
        <div className="container mx-auto px-4 mb-12">
          <h2 id="recent-wins-heading" className="text-4xl md:text-5xl font-extrabold text-white text-center mb-4 font-display tracking-tight">
            Your Content, Edited Like You See Online
          </h2>
          <p className="text-gray-400 text-base md:text-lg text-center max-w-2xl mx-auto">
            Stop guessing. We turn your raw recording into high-retention Reels and Shorts using the same viral editing styles used by top creators.
          </p>
        </div>
        
        <div
          className="overflow-hidden group"
          onMouseEnter={() => !reelsPlaying && reelsRef.current?.classList.add('marquee-paused')}
          onMouseLeave={() => { if (!reelsPlaying) reelsRef.current?.classList.remove('marquee-paused'); }}
        >
          <div ref={reelsRef} className={`flex gap-6 animate-reels-marquee ${reelsPlaying ? 'marquee-paused' : ''}`}>
            {[...reels, ...reels].map((reel, index) => (
              <div 
                key={`${reel.id}-${index}`} 
                className="flex-none w-[280px] md:w-[320px] aspect-[9/16] relative shadow-[0_0_20px_rgba(16,185,129,0.1)] hover:shadow-[0_0_30px_rgba(16,185,129,0.2)] transition-shadow duration-300"
              >
                <video
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover rounded-xl border border-gray-800"
                  onPlay={() => handleVideoPlay('reels')}
                  onPause={() => handleVideoPause('reels')}
                  onEnded={() => handleVideoPause('reels')}
                  onClick={(e) => {
                    const video = e.currentTarget;
                    if (video.muted) {
                      video.muted = false;
                      video.currentTime = 0;
                    } else {
                      video.muted = true;
                    }
                  }}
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

      {/* Studio Specs Section - Bento Grid */}
      <section id="studio" className="py-24 bg-[#111] border-y border-white/5" aria-labelledby="studio-specs-heading">
        <div className="container mx-auto px-4">
          <h2 id="studio-specs-heading" className="text-xs font-display font-semibold tracking-[0.5em] text-emerald-500 uppercase mb-12 text-center">
            THE STUDIO
          </h2>
          
          {/* Specs Icon Bar */}
          <div className="grid grid-cols-4 md:grid-cols-7 gap-4 md:gap-6 max-w-5xl mx-auto">
            {specs.map((spec, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex flex-col items-center gap-3"
              >
                <div className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-white/5 flex items-center justify-center border border-emerald-500/20 text-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.15)]">
                  <spec.icon className="w-5 h-5" />
                </div>
                <h3 className="text-ice-white font-medium text-[10px] md:text-xs tracking-wide text-center max-w-[80px] md:max-w-[100px]">
                  {spec.title}
                </h3>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Studio Tour Marquee / Gallery */}
        <div
          id="gallery"
          className="overflow-hidden group mt-12"
          onMouseEnter={() => !galleryPlaying && galleryRef.current?.classList.add('marquee-paused')}
          onMouseLeave={() => { if (!galleryPlaying) galleryRef.current?.classList.remove('marquee-paused'); }}
        >
          <div ref={galleryRef} className={`flex gap-6 animate-studio-marquee ${galleryPlaying ? 'marquee-paused' : ''}`}>
            {[...studioMedia, ...studioMedia].map((media, index) => (
              <div
                key={`${media.id}-${index}`}
                className="flex-none w-[350px] md:w-[450px] aspect-[4/3] overflow-hidden rounded-2xl border border-gray-800"
              >
                {media.type === "image" ? (
                  <img
                    src={media.src}
                    alt={media.alt}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover"
                    aria-label={media.alt}
                    onPlay={() => handleVideoPlay('gallery')}
                    onPause={() => handleVideoPause('gallery')}
                    onEnded={() => handleVideoPause('gallery')}
                    onClick={(e) => {
                      const video = e.currentTarget;
                      if (video.muted) {
                        video.muted = false;
                        video.currentTime = 0;
                      } else {
                        video.muted = true;
                      }
                    }}
                  >
                    <source src={media.src} type="video/mp4" />
                  </video>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Calculator/Pricing/Booking Section */}
      <div id="pricing" className="scroll-mt-20"></div>
      <div id="booking" className="scroll-mt-20"></div>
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

      {/* Remote Post-Production Section */}
      <section id="remote-editing" className="py-24 bg-[#050505] border-t border-white/5" aria-labelledby="remote-editing-heading">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <h2 id="remote-editing-heading" className="text-xs font-display font-semibold tracking-[0.5em] text-emerald-500 uppercase mb-4">
            REMOTE SERVICES
          </h2>
          <p className="text-3xl md:text-4xl font-display font-bold text-white mb-4">
            Remote Post-Production
          </p>
          <p className="text-xl md:text-2xl text-gray-300 mb-6">
            Record anywhere. We handle the rest.
          </p>
          <p className="text-gray-400 text-base md:text-lg max-w-2xl mx-auto mb-12 leading-relaxed">
            Have footage from Riverside, Zoom, or your own camera? Send us your raw files, and we will turn them into professional episodes and clips.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="sms:+15616742771"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#111] border border-white/20 rounded-full text-white font-bold hover:bg-emerald-600 hover:border-emerald-600 transition-all"
            >
              <span className="text-xl">💬</span>
              Text Us for a Quote
            </a>
            <a
              href="mailto:cole@echostudiosfl.com"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#111] border border-white/20 rounded-full text-white font-bold hover:bg-emerald-600 hover:border-emerald-600 transition-all"
            >
              <span className="text-xl">📧</span>
              Email Raw Files
            </a>
            <a
              href="tel:+15616742771"
              onClick={() => {
                if (typeof window.report_call === 'function') {
                  window.report_call("tel:+15616742771");
                }
              }}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#111] border border-white/20 rounded-full text-white font-bold hover:bg-emerald-600 hover:border-emerald-600 transition-all"
            >
              <span className="text-xl">📞</span>
              Call to Discuss
            </a>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-background border-t border-white/5" aria-labelledby="faq-heading">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 id="faq-heading" className="text-xs font-display font-semibold tracking-[0.5em] text-emerald-500 uppercase mb-4 text-center">
            FAQ
          </h2>
          <p className="text-3xl md:text-4xl font-display font-bold text-ice-white text-center mb-12">
            Frequently Asked Questions
          </p>
          
          <Accordion type="single" collapsible className="space-y-2">
            {faqs.map((faq, index) => (
              <AccordionItem 
                key={index} 
                value={`item-${index}`}
                className="border border-white/10 rounded-sm bg-white/[0.02] px-6 data-[state=open]:border-emerald-600/30"
              >
                <AccordionTrigger className="text-ice-white text-base md:text-lg font-medium hover:no-underline hover:text-emerald-400 transition-colors">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-platinum/70 text-base leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <Footer />

      {/* MASTER MOBILE STICKY BAR - ROOT LEVEL */}
      <div className="fixed bottom-0 left-0 w-full z-[9999] p-4 bg-black/95 backdrop-blur-xl border-t border-white/10 flex flex-col gap-3 md:hidden">
        
        {/* BUTTON 1: CALL (White) */}
        <a 
          href="tel:5616742771" 
          onClick={() => {
            if (typeof window.report_call === 'function') {
              window.report_call("tel:5616742771");
            }
          }}
          className="w-full bg-white text-green-900 font-black uppercase tracking-wider py-3 rounded-full text-center shadow-lg active:scale-95 transition-transform"
        >
          Call Studio
        </a>

        {/* BUTTON 2: BOOK (Green) */}
        <button 
          onClick={() => document.getElementById('calculator')?.scrollIntoView({ behavior: 'smooth' })}
          className="w-full bg-green-600 text-white font-black uppercase tracking-wider py-3 rounded-full text-center shadow-lg active:scale-95 transition-transform"
        >
          Book A Session
        </button>
      </div>
    </div>
  );
}
