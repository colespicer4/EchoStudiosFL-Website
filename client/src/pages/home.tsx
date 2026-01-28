import { useState } from "react";
import { motion } from "framer-motion";
import { Camera, Mic, Users, Monitor, Globe, Car, Layers } from "lucide-react";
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

const clientVideos = [
  { id: "CbmkLe1MOuM", title: "Full Episode Production", guest: "Studio Session", type: "video" },
  { id: "lq8-ZHJuF5g", title: "Business & Strategy", guest: "Studio Session", type: "video" },
  { id: "OrDzlKBNmpk", title: "Professional Interview", guest: "Studio Session", type: "video" },
  { id: "hF9izNRxcyk", title: "Viral Social Clip", guest: "Shorts Reel", type: "short" },
  { id: "KVZpvXT9vgk", title: "High Retention Edit", guest: "Shorts Reel", type: "short" },
  { id: "ua_357IUd3U", title: "Content Strategy", guest: "Shorts Reel", type: "short" },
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
      <section className="py-24 bg-background" aria-labelledby="recent-wins-heading">
        <div className="container mx-auto px-4 mb-12">
          <h2 id="recent-wins-heading" className="text-4xl md:text-5xl font-extrabold text-white text-center mb-4 font-display tracking-tight">
            Your Content, Edited Like You See Online
          </h2>
          <p className="text-gray-400 text-base md:text-lg text-center max-w-2xl mx-auto">
            Stop guessing. We turn your raw recording into high-retention Reels and Shorts using the same viral editing styles used by top creators.
          </p>
        </div>
        
        <div className="overflow-hidden group">
          <div className="flex gap-6 animate-reels-marquee group-hover:[animation-play-state:paused]">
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
      <section className="py-24 bg-[#111] border-y border-white/5" aria-labelledby="studio-specs-heading">
        <div className="container mx-auto px-4">
          <h2 id="studio-specs-heading" className="text-xs font-display font-semibold tracking-[0.5em] text-emerald-500 uppercase mb-12 text-center">
            THE STUDIO
          </h2>
          
          {/* Bento Grid Layout */}
          <div className="grid grid-cols-2 md:grid-cols-4 grid-rows-3 gap-4 h-[500px] md:h-[600px] max-w-6xl mx-auto">
            
            {/* Cell A - Main Studio Hero (Large) */}
            <div className="col-span-2 row-span-2 relative rounded-3xl overflow-hidden border border-white/10 group">
              <img
                src={studio1}
                alt="Echo Studios main recording room"
                className="w-full h-full object-cover transition-all duration-500 group-hover:brightness-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <h3 className="text-white font-bold text-lg md:text-xl mb-1">The Main Room</h3>
                <p className="text-gray-300 text-sm">Acoustic Treatment & Cinema Lighting</p>
              </div>
            </div>

            {/* Cell B - Teleprompter (Tall) */}
            <div className="row-span-2 relative rounded-3xl overflow-hidden border border-white/10 group">
              <img
                src={teleprompter}
                alt="Professional teleprompter setup"
                className="w-full h-full object-cover transition-all duration-500 group-hover:brightness-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4">
                <h3 className="text-white font-bold text-sm md:text-base mb-1">Pro Teleprompter</h3>
                <p className="text-gray-300 text-xs">Never memorize a line again</p>
              </div>
            </div>

            {/* Cell D - Tech Spec: Sony 4K */}
            <div className="relative rounded-3xl overflow-hidden border border-white/10 bg-[#1a1a1a] flex flex-col items-center justify-center p-4 group hover:bg-[#222] transition-colors">
              <Camera className="w-8 h-8 md:w-10 md:h-10 text-emerald-500 mb-3" />
              <h3 className="text-white font-bold text-sm md:text-base text-center">Sony 4K Systems</h3>
              <p className="text-gray-400 text-xs text-center mt-1">5 Camera Angles</p>
            </div>

            {/* Cell C - Green Screen Video (Wide) */}
            <div className="col-span-2 relative rounded-3xl overflow-hidden border border-white/10 group">
              <video
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover transition-all duration-500 group-hover:brightness-110"
              >
                <source src={greenscreenDemo} type="video/mp4" />
              </video>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4">
                <h3 className="text-white font-bold text-sm md:text-base mb-1">Green Screen</h3>
                <p className="text-gray-300 text-xs">Chroma Key Ready</p>
              </div>
            </div>

            {/* Cell E - Tech Spec: Broadcast Audio */}
            <div className="relative rounded-3xl overflow-hidden border border-white/10 bg-[#1a1a1a] flex flex-col items-center justify-center p-4 group hover:bg-[#222] transition-colors">
              <Mic className="w-8 h-8 md:w-10 md:h-10 text-emerald-500 mb-3" />
              <h3 className="text-white font-bold text-sm md:text-base text-center">Broadcast Audio</h3>
              <p className="text-gray-400 text-xs text-center mt-1">Pro Microphones</p>
            </div>

          </div>
        </div>
      </section>

      {/* Recorded at Echo Section - Infinite Marquee */}
      <section className="py-24 bg-background border-t border-white/5" aria-labelledby="recorded-at-echo-heading">
        <div className="container mx-auto px-4 mb-12">
          <h2 id="recorded-at-echo-heading" className="text-xs font-display font-semibold tracking-[0.5em] text-emerald-500 uppercase mb-4 text-center">
            RECORDED AT ECHO
          </h2>
          <p className="text-3xl md:text-4xl font-display font-bold text-ice-white text-center mb-4">
            Real Client Productions
          </p>
          <p className="text-gray-400 text-base md:text-lg text-center max-w-2xl mx-auto">
            Full episodes and viral shorts—all filmed and edited at Echo Studios.
          </p>
        </div>

        {/* Full Episodes Marquee */}
        <div className="mb-12">
          <div className="container mx-auto px-4 mb-6">
            <h3 className="text-sm font-display font-semibold tracking-widest text-gray-500 uppercase">Full Episodes</h3>
          </div>
          <div className="overflow-hidden group">
            <div className="flex gap-8 animate-marquee group-hover:[animation-play-state:paused]">
              {[...clientVideos.filter(v => v.type === "video"), ...clientVideos.filter(v => v.type === "video")].map((video, index) => (
                <div
                  key={`${video.id}-${index}`}
                  className="flex-none w-[400px]"
                >
                  <div className="aspect-video rounded-lg overflow-hidden border border-white/10 shadow-[0_0_20px_rgba(16,185,129,0.05)] hover:shadow-[0_0_30px_rgba(16,185,129,0.1)] transition-shadow duration-300">
                    <iframe
                      src={`https://www.youtube.com/embed/${video.id}`}
                      title={video.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="w-full h-full"
                    />
                  </div>
                  <div className="mt-3">
                    <h4 className="text-ice-white font-medium text-sm">{video.title}</h4>
                    <p className="text-gray-500 text-xs">{video.guest}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Viral Shorts Marquee */}
        <div>
          <div className="container mx-auto px-4 mb-6">
            <h3 className="text-sm font-display font-semibold tracking-widest text-gray-500 uppercase">Viral Shorts</h3>
          </div>
          <div className="overflow-hidden group">
            <div className="flex gap-6 animate-marquee-reverse group-hover:[animation-play-state:paused]">
              {[...clientVideos.filter(v => v.type === "short"), ...clientVideos.filter(v => v.type === "short")].map((video, index) => (
                <div
                  key={`${video.id}-${index}`}
                  className="flex-none w-[250px]"
                >
                  <div className="aspect-[9/16] rounded-lg overflow-hidden border border-white/10 shadow-[0_0_20px_rgba(16,185,129,0.05)] hover:shadow-[0_0_30px_rgba(16,185,129,0.1)] transition-shadow duration-300">
                    <iframe
                      src={`https://www.youtube.com/embed/${video.id}`}
                      title={video.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="w-full h-full"
                    />
                  </div>
                  <div className="mt-3 text-center">
                    <h4 className="text-ice-white font-medium text-sm">{video.title}</h4>
                    <p className="text-gray-500 text-xs">{video.guest}</p>
                  </div>
                </div>
              ))}
            </div>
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
        <a href="tel:5616742771" className="w-full bg-white text-green-900 font-black uppercase tracking-wider py-3 rounded-full text-center shadow-lg active:scale-95 transition-transform">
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
