import { useState } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Check, Mic, Film, Plus, Minus, X, Calendar, Phone, Mail, User, Play, Video, Rss, Scissors, HardDrive, Loader2 } from "lucide-react";
import emailjs from "@emailjs/browser";

// Declare global tracking functions for TypeScript
declare global {
  interface Window {
    gtag_report_conversion?: (url: string) => boolean;
    report_booking?: (url: string) => boolean;
    report_call?: (url: string) => boolean;
  }
}

const EMAIL_SERVICE_ID = "service_g7ilun9";
const QUOTE_TEMPLATE_ID = "template_bv2shh7";
const EMAIL_PUBLIC_KEY = "_6YZqkZ7FfbtMwD4G";

import pricingClip1 from "@assets/pricing-clip-1_1769737100496.mp4";
import pricingClip2 from "@assets/pricing-clip-2_1769737100496.mp4";
import pricingClip3 from "@assets/pricing-clip-3_1769737100496.mp4";

// Simple SVG icons for distribution platforms
const SpotifyIcon = () => (
  <svg viewBox="0 0 24 24" className="w-6 h-6" fill="currentColor">
    <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/>
  </svg>
);

const ApplePodcastIcon = () => (
  <svg viewBox="0 0 24 24" className="w-6 h-6" fill="currentColor">
    <path d="M5.34 0A5.328 5.328 0 000 5.34v13.32A5.328 5.328 0 005.34 24h13.32A5.328 5.328 0 0024 18.66V5.34A5.328 5.328 0 0018.66 0H5.34zm6.525 2.568c4.992 0 9.058 4.066 9.058 9.058 0 1.986-.65 3.902-1.85 5.476-.198.263-.587.342-.857.143-.27-.198-.348-.587-.143-.857a7.463 7.463 0 001.55-4.588c0-4.166-3.392-7.558-7.558-7.558S4.466 7.46 4.466 11.626c0 1.644.533 3.197 1.54 4.492.197.27.143.66-.12.858-.27.198-.66.143-.858-.127a9.036 9.036 0 01-1.862-5.223c0-4.992 4.066-9.058 9.058-9.058zm-.014 3.875a5.163 5.163 0 015.156 5.156 5.163 5.163 0 01-2.098 4.161.607.607 0 01-.84-.143.607.607 0 01.143-.84 3.937 3.937 0 001.595-3.178 3.959 3.959 0 00-3.956-3.956 3.959 3.959 0 00-3.956 3.956c0 1.217.56 2.37 1.517 3.123.27.198.326.587.127.857a.62.62 0 01-.857.127 5.163 5.163 0 01-1.987-4.107 5.163 5.163 0 015.156-5.156zm.014 3.837c.723 0 1.3.577 1.3 1.3 0 .722-.577 1.3-1.3 1.3-.723 0-1.3-.578-1.3-1.3 0-.723.577-1.3 1.3-1.3zm-1.495 3.272c.12-.306.467-.468.78-.348.312.127.468.467.348.78l-1.646 4.548c-.278.77-1.376.77-1.654 0-.278-.77.397-1.63 1.203-1.415l.97-3.565zm2.99 0l.97 3.565c.806-.215 1.48.645 1.203 1.415-.278.77-1.376.77-1.654 0l-1.646-4.548a.602.602 0 01.348-.78.602.602 0 01.78.348z"/>
  </svg>
);

const YouTubeIcon = () => (
  <svg viewBox="0 0 24 24" className="w-6 h-6" fill="currentColor">
    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
  </svg>
);

const AmazonMusicIcon = () => (
  <svg viewBox="0 0 24 24" className="w-6 h-6" fill="currentColor">
    <path d="M.045 18.02c.07-.116.157-.195.27-.235.107-.04.218-.04.33 0 1.162.436 2.353.78 3.573 1.028 1.22.247 2.462.372 3.728.372 1.102 0 2.179-.09 3.232-.272 1.053-.18 2.06-.445 3.018-.793.958-.348 1.85-.773 2.677-1.273.826-.502 1.564-1.07 2.215-1.705.09-.09.195-.135.315-.135.1 0 .195.035.285.105.09.07.15.153.18.252.03.1.015.2-.045.302-.77 1.02-1.68 1.915-2.73 2.685-1.05.77-2.19 1.4-3.42 1.89-1.23.49-2.52.84-3.87 1.05-1.35.21-2.715.314-4.095.314-1.66 0-3.27-.18-4.83-.54-1.56-.36-3.045-.88-4.455-1.56-.096-.053-.147-.147-.153-.28zm6.21-6.27c0-.617.147-1.17.443-1.658.295-.49.69-.875 1.183-1.16.492-.286 1.04-.494 1.64-.625.6-.132 1.206-.198 1.818-.198.738 0 1.463.072 2.175.218.712.146 1.378.356 1.998.63v-.487c0-.587-.176-1.055-.53-1.405-.353-.35-.862-.525-1.528-.525-.422 0-.863.058-1.323.174-.46.117-.907.275-1.342.474-.19.086-.357.105-.502.057-.145-.048-.245-.147-.302-.298-.057-.15-.037-.307.06-.473.097-.165.248-.28.452-.345.562-.223 1.162-.403 1.8-.54.638-.136 1.263-.204 1.877-.204.928 0 1.696.218 2.305.654.608.437.954 1.122 1.035 2.056.057.694.086 1.388.086 2.08v4.53c0 .24-.13.36-.39.36h-.96c-.22 0-.35-.12-.39-.36l-.06-.63c-.493.41-.99.72-1.493.93-.503.21-1.14.315-1.91.315-.45 0-.884-.063-1.305-.19-.42-.127-.794-.318-1.12-.572-.327-.254-.59-.57-.787-.95-.198-.38-.297-.823-.297-1.332zm5.88-1.02c-.547-.18-1.083-.27-1.608-.27-.55 0-1.05.075-1.5.225-.45.15-.823.367-1.118.65-.295.284-.443.623-.443 1.02 0 .415.15.75.45 1.005.3.256.7.383 1.2.383.475 0 .92-.086 1.335-.258.415-.173.805-.397 1.17-.674.365-.277.64-.585.825-.926.185-.34.278-.7.278-1.08 0-.025-.03-.05-.09-.075z"/>
    <path d="M21.96 19.76c.27-.16.587-.257.95-.29.363-.033.7.023 1.013.168.312.144.548.348.708.612.16.264.19.564.09.9-.12.36-.33.612-.63.756-.3.144-.647.202-1.04.174-.393-.028-.77-.126-1.133-.294-.363-.168-.636-.39-.818-.666l.87-.54c.1.17.25.3.45.39.2.09.41.13.63.12.22-.01.39-.07.51-.18.12-.11.16-.25.12-.42-.04-.17-.15-.3-.33-.39-.18-.09-.4-.11-.66-.06l-.45.09c-.18.03-.33-.01-.45-.12-.12-.11-.15-.25-.09-.42z"/>
  </svg>
);

const REEL_TIERS = [
  { id: "basic", name: "Basic", price: 15, description: "Simple cuts & captions" },
  { id: "pro", name: "Pro", price: 25, description: "Transitions & effects" },
  { id: "premium", name: "Premium", price: 40, description: "Full viral treatment" },
  { id: "custom", name: "Custom Style", price: 0, description: "Match any viral format" },
];

interface CalculatorProps {
  onBookNow: (config: {
    packageType: string;
    sessionCount: number;
    addOns: string[];
    totalPrice: number;
  }) => void;
}

export default function Calculator({ onBookNow }: CalculatorProps) {
  const [activeTab, setActiveTab] = useState<"one-time" | "packages">("one-time");
  const [showRetainerModal, setShowRetainerModal] = useState(false);
  const [showBookingModal, setShowBookingModal] = useState(false);
  
  // Session config
  const [sessionType, setSessionType] = useState<"podcast" | "content">("podcast");
  const [studioHours, setStudioHours] = useState(1);
  
  // Add-ons (Podcast mode)
  const [teleprompter, setTeleprompter] = useState(false);
  const [episodeCount, setEpisodeCount] = useState(0);
  const [cinematicTrailer, setCinematicTrailer] = useState(false);
  const [showTrailerModal, setShowTrailerModal] = useState(false);
  const [showTrailerInfo, setShowTrailerInfo] = useState(false);
  const [virtualGuest, setVirtualGuest] = useState(false);
  const [showVirtualGuestInfo, setShowVirtualGuestInfo] = useState(false);
  
  // Add-ons (Content Batching mode)
  const [fullRecordingDelivery, setFullRecordingDelivery] = useState(false);
  
  // Reels - Mix and Match (independent counters for each tier)
  const [basicReelCount, setBasicReelCount] = useState(0);
  const [proReelCount, setProReelCount] = useState(0);
  const [premiumReelCount, setPremiumReelCount] = useState(0);
  const [customReelSelected, setCustomReelSelected] = useState(false);
  
  // Booking form
  const [formData, setFormData] = useState({ name: "", email: "", phone: "" });
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [agreedToSms, setAgreedToSms] = useState(false);
  const [clientName, setClientName] = useState("");
  const [clientEmail, setClientEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Calculate hourly cost with progressive discount
  const calculateHourlyCost = (hours: number): number => {
    let total = 0;
    for (let i = 1; i <= hours; i++) {
      if (i === 1) total += 195;
      else if (i === 2) total += 175;
      else total += 150;
    }
    return total;
  };

  // Calculate episode editing cost with progressive discount
  const calculateEditingCost = (episodes: number): number => {
    let total = 0;
    for (let i = 1; i <= episodes; i++) {
      if (i === 1) total += 50;
      else if (i === 2) total += 42.50;
      else total += 35;
    }
    return total;
  };

  // Calculate total
  const calculateTotal = (): number => {
    let total = calculateHourlyCost(studioHours);
    
    // Add-ons based on session type
    if (sessionType === "podcast") {
      if (teleprompter) total += 25;
      total += calculateEditingCost(episodeCount);
      if (cinematicTrailer) total += 35;
      if (virtualGuest) total += 25;
    } else {
      // Content Batching mode
      if (fullRecordingDelivery) total += 25;
      if (teleprompter) total += 25;
    }
    
    // Reels - Mix and Match
    total += basicReelCount * 15;
    total += proReelCount * 25;
    total += premiumReelCount * 40;
    
    return total;
  };

  const totalPrice = calculateTotal();
  const depositAmount = 100;

  const handleBookSession = () => {
    setShowBookingModal(true);
  };

  const handleCustomRequest = () => {
    setShowBookingModal(true);
  };

  const handleSubmitBooking = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Build add-ons list
    const addOns: string[] = [];
    if (sessionType === "podcast") {
      if (teleprompter) addOns.push('teleprompter');
      if (episodeCount > 0) addOns.push(`editing-${episodeCount}-episodes`);
      if (cinematicTrailer) addOns.push('cinematic-trailer');
      if (virtualGuest) addOns.push('virtual-guest');
    } else {
      if (fullRecordingDelivery) addOns.push('full-recording-delivery');
      if (teleprompter) addOns.push('teleprompter');
    }
    if (basicReelCount > 0) addOns.push(`basic-reels-${basicReelCount}`);
    if (proReelCount > 0) addOns.push(`pro-reels-${proReelCount}`);
    if (premiumReelCount > 0) addOns.push(`premium-reels-${premiumReelCount}`);
    
    if (customReelSelected) {
      addOns.push('custom-production-package');
    }
    
    onBookNow({
      packageType: customReelSelected ? 'custom' : sessionType,
      sessionCount: studioHours,
      addOns,
      totalPrice: customReelSelected ? 0 : totalPrice,
    });
    
    if (customReelSelected) {
      alert('Request Received! We\'ll be in touch shortly to discuss your style.');
    } else {
      alert('Redirecting to Stripe...');
    }
    setShowBookingModal(false);
  };

  return (
    <div className="space-y-8 relative">
      {/* Split Path Tabs */}
      <div className="text-center mb-8">
        <h3 className="text-xs font-display font-semibold tracking-[0.3em] text-emerald-500 uppercase mb-6">
          BUILD YOUR SESSION
        </h3>
        <div className="inline-flex rounded-full border border-white/20 p-1 bg-white/5">
          <button
            onClick={() => setActiveTab("one-time")}
            className={`px-6 py-3 rounded-full text-sm font-bold uppercase tracking-wider transition-all ${
              activeTab === "one-time"
                ? "bg-emerald-600 text-white"
                : "text-gray-400 hover:text-white"
            }`}
          >
            One-Time Session
          </button>
          <button
            onClick={() => {
              setActiveTab("packages");
              setShowRetainerModal(true);
            }}
            className={`px-6 py-3 rounded-full text-sm font-bold uppercase tracking-wider transition-all ${
              activeTab === "packages"
                ? "bg-emerald-600 text-white"
                : "text-gray-400 hover:text-white"
            }`}
          >
            Packages & Retainers
          </button>
        </div>
        <p className="text-xs text-gray-500 mt-4 text-center">
          *Need a 6-month contract or specific retainer? Select "Custom Style" below or book a call.
        </p>
      </div>

      {/* One-Time Session Calculator */}
      {activeTab === "one-time" && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-10"
        >
          {/* Step 1: Session Type */}
          <div className="space-y-4">
            <h4 className="text-xs font-display font-semibold tracking-[0.2em] text-gray-400 uppercase">
              Step 1: Choose Session Type
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <button
                onClick={() => setSessionType("podcast")}
                className={`p-6 border rounded-lg text-left transition-all flex items-center gap-4 ${
                  sessionType === "podcast"
                    ? "border-emerald-600 bg-emerald-600/10"
                    : "border-white/10 bg-white/[0.02] hover:border-white/20"
                }`}
              >
                <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                  sessionType === "podcast" ? "bg-emerald-600" : "bg-white/10"
                }`}>
                  <Mic className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h5 className="text-lg font-bold text-white">Podcast Session</h5>
                  <p className="text-sm text-gray-400">Focuses on Episodes</p>
                </div>
                {sessionType === "podcast" && (
                  <div className="ml-auto">
                    <Check className="w-5 h-5 text-emerald-500" />
                  </div>
                )}
              </button>
              
              <button
                onClick={() => setSessionType("content")}
                className={`p-6 border rounded-lg text-left transition-all flex items-center gap-4 ${
                  sessionType === "content"
                    ? "border-emerald-600 bg-emerald-600/10"
                    : "border-white/10 bg-white/[0.02] hover:border-white/20"
                }`}
              >
                <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                  sessionType === "content" ? "bg-emerald-600" : "bg-white/10"
                }`}>
                  <Film className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h5 className="text-lg font-bold text-white">Content Batching</h5>
                  <p className="text-sm text-gray-400">Focuses on Reels</p>
                </div>
                {sessionType === "content" && (
                  <div className="ml-auto">
                    <Check className="w-5 h-5 text-emerald-500" />
                  </div>
                )}
              </button>
            </div>
          </div>

          {/* Step 2: Studio Hours */}
          <div className="space-y-4">
            <h4 className="text-xs font-display font-semibold tracking-[0.2em] text-gray-400 uppercase">
              Step 2: Studio Hours
            </h4>
            <div className="p-6 border border-white/10 rounded-lg bg-white/[0.02]">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-sm text-gray-400">Progressive Discount Applied</p>
                  <p className="text-xs text-gray-500 mt-1">Hour 1: $195 • Hour 2: $175 • Hour 3+: $150</p>
                </div>
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => setStudioHours(Math.max(1, studioHours - 1))}
                    className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white/10 transition-colors"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="text-3xl font-bold text-white w-12 text-center">{studioHours}</span>
                  <button
                    onClick={() => setStudioHours(studioHours + 1)}
                    className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white/10 transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <div className="flex justify-between items-center pt-4 border-t border-white/10">
                <span className="text-gray-400">Studio Time Subtotal</span>
                <span className="text-2xl font-bold text-emerald-500">${calculateHourlyCost(studioHours)}</span>
              </div>
            </div>

            {/* Raw Files Feature Badge */}
            <div className="mt-4 flex items-center justify-center gap-2">
              <div className="w-5 h-5 rounded-full bg-[#39ff14]/20 flex items-center justify-center">
                <Check className="w-3 h-3 text-[#39ff14]" />
              </div>
              <span className="text-sm font-semibold text-[#39ff14] uppercase tracking-widest">
                Raw File Delivery Included with Every Recording
              </span>
            </div>
          </div>

          {/* Step 3: Add-ons */}
          <div className="space-y-4">
            <h4 className="text-xs font-display font-semibold tracking-[0.2em] text-gray-400 uppercase">
              Step 3: Add-ons
            </h4>
            <div className="space-y-3">
              {/* Raw Files - Always included */}
              <div className="p-4 border border-emerald-600/30 rounded-lg bg-emerald-600/5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-emerald-600 flex items-center justify-center">
                    <Check className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <span className="text-white font-medium">Delivery of Raw Files (Unsynced)</span>
                    <p className="text-xs text-gray-400">Delivered as individual files. Requires syncing in post-production.</p>
                  </div>
                </div>
                <span className="text-emerald-500 font-bold uppercase text-sm tracking-wider">Included</span>
              </div>

              {/* Podcast Mode Options */}
              {sessionType === "podcast" && (
                <>
                  {/* Full Episodes to Edit */}
                  <div className={`p-4 border rounded-lg transition-all ${
                    episodeCount > 0
                      ? "border-emerald-600 bg-emerald-600/10"
                      : "border-white/10 bg-white/[0.02]"
                  }`}>
                    <div className="flex items-center justify-between mb-2">
                      <div>
                        <span className="text-white font-medium">Full Episodes to Edit</span>
                        <p className="text-xs text-gray-500 mt-1">Ep 1: $50 • Ep 2: $42.50 • Ep 3+: $35</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => setEpisodeCount(Math.max(0, episodeCount - 1))}
                          className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white/10 transition-colors"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-xl font-bold text-white w-8 text-center">{episodeCount}</span>
                        <button
                          onClick={() => setEpisodeCount(episodeCount + 1)}
                          className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white/10 transition-colors"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                    <p className="text-xs text-gray-500 mt-2">
                      *Recording multiple episodes? Please select the total number of episodes you need edited (e.g., 2 episodes = Select 2).
                    </p>
                    <p className="text-xs text-gray-400 italic mt-2">
                      Not sure yet? Leave editing at 0 to book "Studio Only". You can decide on edits after you review your footage.
                    </p>
                    {episodeCount > 0 && (
                      <div className="flex justify-end mt-3 pt-3 border-t border-white/10">
                        <span className="text-emerald-500 font-bold">+${calculateEditingCost(episodeCount).toFixed(2)}</span>
                      </div>
                    )}
                  </div>

                  {/* Cinematic Teaser Trailer */}
                  <div className={`p-4 border rounded-lg transition-all ${
                    cinematicTrailer
                      ? "border-emerald-600 bg-emerald-600/10"
                      : "border-white/10 bg-white/[0.02]"
                  }`}>
                    <button
                      onClick={() => setCinematicTrailer(!cinematicTrailer)}
                      className="w-full flex items-center justify-between"
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                          cinematicTrailer ? "bg-emerald-600" : "border border-white/30"
                        }`}>
                          {cinematicTrailer && <Check className="w-4 h-4 text-white" />}
                        </div>
                        <div className="text-left">
                          <span className="text-white font-medium">Cinematic Teaser Trailer (Vertical)</span>
                          <span
                            onClick={(e) => {
                              e.stopPropagation();
                              setShowTrailerModal(true);
                            }}
                            className="ml-2 text-emerald-500 text-sm underline hover:text-emerald-400 cursor-pointer"
                          >
                            (See Example)
                          </span>
                          <span
                            onClick={(e) => {
                              e.stopPropagation();
                              setShowTrailerInfo(!showTrailerInfo);
                            }}
                            className="ml-2 inline-flex items-center gap-1 text-emerald-500 text-xs hover:text-emerald-400 cursor-pointer"
                          >
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-3.5 h-3.5">
                              <path fillRule="evenodd" d="M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0ZM8.94 6.94a.75.75 0 1 1-1.061-1.061 3 3 0 1 1 2.871 5.026v.345a.75.75 0 0 1-1.5 0v-.5c0-.72.57-1.172 1.081-1.287A1.5 1.5 0 1 0 8.94 6.94ZM10 15a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z" clipRule="evenodd" />
                            </svg>
                            More Info
                          </span>
                        </div>
                      </div>
                      <span className={cinematicTrailer ? "text-emerald-500 font-bold" : "text-gray-400"}>+$35</span>
                    </button>
                    <p className="text-xs text-gray-400 mt-3 ml-9">
                      A high-energy 30-60 second highlight reel edited to music. Perfect for promoting your episode on Instagram & TikTok.
                    </p>
                    {showTrailerInfo && (
                      <div className="mt-3 ml-9 p-3 bg-white/5 border border-white/10 rounded-lg">
                        <p className="text-xs text-gray-300">
                          We take the best moments from your recording and edit them into a fast-paced trailer with background music and transitions.
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Virtual Guest Integration */}
                  <div className={`p-4 border rounded-lg transition-all ${
                    virtualGuest
                      ? "border-emerald-600 bg-emerald-600/10"
                      : "border-white/10 bg-white/[0.02]"
                  }`}>
                    <button
                      onClick={() => setVirtualGuest(!virtualGuest)}
                      className="w-full flex items-center justify-between"
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                          virtualGuest ? "bg-emerald-600" : "border border-white/30"
                        }`}>
                          {virtualGuest && <Check className="w-4 h-4 text-white" />}
                        </div>
                        <div className="text-left">
                          <span className="text-white font-medium">Virtual Guest Integration</span>
                          <span
                            onClick={(e) => {
                              e.stopPropagation();
                              setShowVirtualGuestInfo(!showVirtualGuestInfo);
                            }}
                            className="ml-2 inline-flex items-center gap-1 text-emerald-500 text-xs hover:text-emerald-400 cursor-pointer"
                          >
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-3.5 h-3.5">
                              <path fillRule="evenodd" d="M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0ZM8.94 6.94a.75.75 0 1 1-1.061-1.061 3 3 0 1 1 2.871 5.026v.345a.75.75 0 0 1-1.5 0v-.5c0-.72.57-1.172 1.081-1.287A1.5 1.5 0 1 0 8.94 6.94ZM10 15a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z" clipRule="evenodd" />
                            </svg>
                            More Info
                          </span>
                        </div>
                      </div>
                      <span className={virtualGuest ? "text-emerald-500 font-bold" : "text-gray-400"}>+$25</span>
                    </button>
                    <p className="text-xs text-gray-400 mt-3 ml-9">
                      Connect with remote guests on a dedicated studio monitor via Riverside.fm.
                    </p>
                    {showVirtualGuestInfo && (
                      <div className="mt-3 ml-9 p-3 bg-white/5 border border-white/10 rounded-lg">
                        <p className="text-xs text-gray-300">
                          Your guest appears on a 50" TV across from you for natural eye contact. Our technician handles the Riverside.fm connection, audio mix, and setup before recording starts.
                        </p>
                      </div>
                    )}
                  </div>
                </>
              )}

              {/* Content Batching Mode Options */}
              {sessionType === "content" && (
                <button
                  onClick={() => setFullRecordingDelivery(!fullRecordingDelivery)}
                  className={`w-full p-4 border rounded-lg flex items-center justify-between transition-all ${
                    fullRecordingDelivery
                      ? "border-emerald-600 bg-emerald-600/10"
                      : "border-white/10 bg-white/[0.02] hover:border-white/20"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                      fullRecordingDelivery ? "bg-emerald-600" : "border border-white/30"
                    }`}>
                      {fullRecordingDelivery && <Check className="w-4 h-4 text-white" />}
                    </div>
                    <div className="text-left">
                      <span className="text-white font-medium">Audio Sync Service (Ready-to-Edit)</span>
                      <p className="text-xs text-gray-400">Don't want the hassle? We pair the high-quality microphone audio to your video files for you.</p>
                    </div>
                  </div>
                  <span className={fullRecordingDelivery ? "text-emerald-500 font-bold" : "text-gray-400"}>+$25</span>
                </button>
              )}

              {/* Teleprompter - Available in both modes */}
              <button
                onClick={() => setTeleprompter(!teleprompter)}
                className={`w-full p-4 border rounded-lg flex items-center justify-between transition-all ${
                  teleprompter
                    ? "border-emerald-600 bg-emerald-600/10"
                    : "border-white/10 bg-white/[0.02] hover:border-white/20"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                    teleprompter ? "bg-emerald-600" : "border border-white/30"
                  }`}>
                    {teleprompter && <Check className="w-4 h-4 text-white" />}
                  </div>
                  <span className="text-white font-medium">Teleprompter</span>
                </div>
                <span className={teleprompter ? "text-emerald-500 font-bold" : "text-gray-400"}>+$25</span>
              </button>

              {teleprompter && (
                <div className="mt-3 rounded-lg overflow-hidden border border-white/10">
                  <img
                    src="/teleprompter-setup.jpg"
                    alt="Echo Studios professional teleprompter setup"
                    className="w-full h-auto object-cover"
                    style={{ maxHeight: "280px" }}
                  />
                  <p className="text-xs text-gray-400 text-center py-2 bg-white/[0.03]">
                    Our professional teleprompter setup.
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Step 4: Reels - Mix and Match */}
          <div className="space-y-4">
            <h4 className="text-xs font-display font-semibold tracking-[0.2em] text-gray-400 uppercase">
              Step 4: Add Viral Reels (Up to 60s) - Mix & Match
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Basic Tier */}
              <div className={`relative p-6 border rounded-lg transition-all ${
                basicReelCount > 0
                  ? "border-emerald-600 bg-emerald-600/10"
                  : "border-white/10 bg-white/[0.02]"
              }`}>
                {basicReelCount > 0 && (
                  <div className="absolute top-3 right-3">
                    <div className="w-6 h-6 rounded-full bg-emerald-600 flex items-center justify-center">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                  </div>
                )}
                <div className="aspect-[9/16] rounded-lg mb-4 overflow-hidden border border-white/10">
                  <video 
                    autoPlay 
                    loop 
                    muted 
                    playsInline 
                    className="w-full h-full object-cover"
                    ref={(el) => { if (el) el.playbackRate = 1.25; }}
                  >
                    <source src={pricingClip1} type="video/mp4" />
                  </video>
                </div>
                <div className="mb-4">
                  <h5 className="text-lg font-bold text-white">Basic</h5>
                  <p className="text-sm text-gray-400">Simple cuts & captions</p>
                  <span className="text-xl font-bold text-emerald-500">$15/reel</span>
                </div>
                <div className="flex items-center justify-center gap-4 pt-4 border-t border-white/10">
                  <button
                    onClick={() => setBasicReelCount(Math.max(0, basicReelCount - 1))}
                    className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white/10 transition-colors"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="text-2xl font-bold text-white w-8 text-center">{basicReelCount}</span>
                  <button
                    onClick={() => setBasicReelCount(basicReelCount + 1)}
                    className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white/10 transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
                {basicReelCount > 0 && (
                  <div className="text-center mt-3">
                    <span className="text-emerald-500 font-bold">+${basicReelCount * 15}</span>
                  </div>
                )}
              </div>

              {/* Pro Tier */}
              <div className={`relative p-6 border rounded-lg transition-all ${
                proReelCount > 0
                  ? "border-emerald-600 bg-emerald-600/10"
                  : "border-white/10 bg-white/[0.02]"
              }`}>
                {proReelCount > 0 && (
                  <div className="absolute top-3 right-3">
                    <div className="w-6 h-6 rounded-full bg-emerald-600 flex items-center justify-center">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                  </div>
                )}
                <div className="aspect-[9/16] rounded-lg mb-4 overflow-hidden border border-white/10">
                  <video 
                    autoPlay 
                    loop 
                    muted 
                    playsInline 
                    className="w-full h-full object-cover"
                    ref={(el) => { if (el) el.playbackRate = 1.25; }}
                  >
                    <source src={pricingClip2} type="video/mp4" />
                  </video>
                </div>
                <div className="mb-4">
                  <h5 className="text-lg font-bold text-white">Pro</h5>
                  <p className="text-sm text-gray-400">Transitions & effects</p>
                  <div className="flex items-baseline gap-2 flex-wrap">
                    <span className="text-xl font-bold text-emerald-500">$25/reel</span>
                    <span className="text-xs text-gray-500">($18/ea on Retainer)</span>
                  </div>
                </div>
                <div className="flex items-center justify-center gap-4 pt-4 border-t border-white/10">
                  <button
                    onClick={() => setProReelCount(Math.max(0, proReelCount - 1))}
                    className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white/10 transition-colors"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="text-2xl font-bold text-white w-8 text-center">{proReelCount}</span>
                  <button
                    onClick={() => setProReelCount(proReelCount + 1)}
                    className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white/10 transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
                {proReelCount > 0 && (
                  <div className="text-center mt-3">
                    <span className="text-emerald-500 font-bold">+${proReelCount * 25}</span>
                  </div>
                )}
                {proReelCount > 3 && (
                  <div className="mt-3 p-2 bg-emerald-600/10 border border-emerald-600/20 rounded-lg">
                    <p className="text-xs text-emerald-400 text-center">
                      Retainer members save ${(25 - 18) * proReelCount} on this order
                    </p>
                  </div>
                )}
              </div>

              {/* Premium Tier */}
              <div className={`relative p-6 border rounded-lg transition-all ${
                premiumReelCount > 0
                  ? "border-emerald-600 bg-emerald-600/10"
                  : "border-white/10 bg-white/[0.02]"
              }`}>
                {premiumReelCount > 0 && (
                  <div className="absolute top-3 right-3">
                    <div className="w-6 h-6 rounded-full bg-emerald-600 flex items-center justify-center">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                  </div>
                )}
                <div className="aspect-[9/16] rounded-lg mb-4 overflow-hidden border border-white/10">
                  <video 
                    autoPlay 
                    loop 
                    muted 
                    playsInline 
                    className="w-full h-full object-cover"
                    ref={(el) => { if (el) el.playbackRate = 1.25; }}
                  >
                    <source src={pricingClip3} type="video/mp4" />
                  </video>
                </div>
                <div className="mb-4">
                  <h5 className="text-lg font-bold text-white">Premium</h5>
                  <p className="text-sm text-gray-400">Full viral treatment</p>
                  <span className="text-xl font-bold text-emerald-500">$40/reel</span>
                </div>
                <div className="flex items-center justify-center gap-4 pt-4 border-t border-white/10">
                  <button
                    onClick={() => setPremiumReelCount(Math.max(0, premiumReelCount - 1))}
                    className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white/10 transition-colors"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="text-2xl font-bold text-white w-8 text-center">{premiumReelCount}</span>
                  <button
                    onClick={() => setPremiumReelCount(premiumReelCount + 1)}
                    className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white/10 transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
                {premiumReelCount > 0 && (
                  <div className="text-center mt-3">
                    <span className="text-emerald-500 font-bold">+${premiumReelCount * 40}</span>
                  </div>
                )}
              </div>

              {/* Custom Style Tier */}
              <div className={`relative p-6 border rounded-lg transition-all col-span-1 md:col-span-3 ${
                customReelSelected
                  ? "border-emerald-600 bg-emerald-600/10"
                  : "border-white/10 bg-white/[0.02]"
              }`}>
                <button
                  onClick={() => setCustomReelSelected(!customReelSelected)}
                  className="w-full flex items-center justify-between"
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                      customReelSelected ? "bg-emerald-600" : "border border-white/30"
                    }`}>
                      {customReelSelected && <Check className="w-4 h-4 text-white" />}
                    </div>
                    <div className="text-left">
                      <h5 className="text-lg font-bold text-white">Custom Style (Inquire)</h5>
                      <p className="text-sm text-gray-400">Match any viral format you've seen online</p>
                    </div>
                  </div>
                  <span className="text-emerald-500 font-bold">Custom Quote</span>
                </button>
              </div>
            </div>
          </div>

          {/* Sticky Footer - Totals */}
          <div className="sticky bottom-0 bg-[#0a0a0a]/98 backdrop-blur-md border-t border-white/10 -mx-4 sm:-mx-8 md:-mx-12 px-4 sm:px-8 md:px-12 py-4 sm:py-6 mt-12 z-40">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
              <div>
                {customReelSelected ? (
                  <div className="text-center md:text-left">
                    <p className="text-xl md:text-2xl font-semibold text-white mb-2">Custom Production Package</p>
                    <p className="text-sm text-gray-400 leading-relaxed max-w-md">
                      Submit your volume requirements below. We will reach out briefly to align on your specific editing style and finalize the creative direction.
                    </p>
                  </div>
                ) : (
                  <>
                    <p className="text-xs text-gray-500 uppercase tracking-widest mb-1">Total Project Price</p>
                    <p className="text-4xl md:text-5xl font-bold text-white">${totalPrice.toLocaleString()}</p>
                    <p className="text-sm text-gray-400 mt-3 leading-relaxed">
                      Pay <span className="text-emerald-500 font-semibold">${depositAmount} deposit</span> today. Remainder charged via Invoice after recording.
                    </p>
                    <p className="text-xs text-gray-500 mt-1">Must cancel 24hrs in advance or deposit is non-refundable.</p>
                  </>
                )}
              </div>
              
              <div className="flex flex-col gap-4">
                {/* Name and Email Inputs */}
                {!customReelSelected && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                      <input
                        type="text"
                        id="client-name"
                        value={clientName}
                        onChange={(e) => setClientName(e.target.value)}
                        placeholder="Your Name"
                        required
                        className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all"
                      />
                    </div>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                      <input
                        type="email"
                        id="client-email"
                        value={clientEmail}
                        onChange={(e) => setClientEmail(e.target.value)}
                        placeholder="Your Email"
                        required
                        className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all"
                      />
                    </div>
                  </div>
                )}

                {/* Terms Agreement Checkbox */}
                {!customReelSelected && (
                  <label className="flex items-start gap-3 cursor-pointer group">
                    <div className="relative flex-shrink-0 mt-0.5">
                      <input
                        type="checkbox"
                        checked={agreedToTerms}
                        onChange={(e) => setAgreedToTerms(e.target.checked)}
                        className="sr-only"
                      />
                      <div className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-all ${
                        agreedToTerms 
                          ? "bg-emerald-600 border-emerald-600" 
                          : "border-gray-500 group-hover:border-gray-400"
                      }`}>
                        {agreedToTerms && <Check className="w-3 h-3 text-white" />}
                      </div>
                    </div>
                    <span className="text-xs text-gray-400 leading-relaxed">
                      I understand that $100 is due now to book, and the remaining balance is due upon invoice after recording.
                    </span>
                  </label>
                )}

                {/* SMS Consent Checkbox */}
                {!customReelSelected && (
                  <label className="flex items-start gap-3 cursor-pointer group">
                    <div className="relative flex-shrink-0 mt-0.5">
                      <input
                        type="checkbox"
                        checked={agreedToSms}
                        onChange={(e) => setAgreedToSms(e.target.checked)}
                        className="sr-only"
                      />
                      <div className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-all ${
                        agreedToSms 
                          ? "bg-emerald-600 border-emerald-600" 
                          : "border-gray-500 group-hover:border-gray-400"
                      }`}>
                        {agreedToSms && <Check className="w-3 h-3 text-white" />}
                      </div>
                    </div>
                    <span className="text-xs text-gray-400 leading-relaxed">
                      I agree to receive SMS text messages from Echo Studios. I have read and agree to the{' '}
                      <a href="/terms-of-service" target="_blank" className="text-emerald-500 underline hover:text-emerald-400">Terms of Service</a>
                      {' '}and{' '}
                      <a href="/privacy-policy" target="_blank" className="text-emerald-500 underline hover:text-emerald-400">Privacy Policy</a>.
                    </span>
                  </label>
                )}

                <Button
                  onClick={async () => {
                    if (customReelSelected) {
                      handleCustomRequest();
                    } else {
                      if (!clientName.trim() || !clientEmail.trim()) {
                        alert("Please enter your name and email to book.");
                        return;
                      }
                      
                      setIsSubmitting(true);
                      
                      const getAddOnLabel = (id: string): string => {
                        switch (id) {
                          case 'teleprompter': return 'Teleprompter';
                          case 'raw-files': return 'Delivery of Raw Files (Unsynced)';
                          case 'audio-sync': return 'Audio Sync Service (Ready-to-Edit)';
                          case 'full-recording-delivery': return 'Audio Sync Service (Ready-to-Edit)';
                          case 'virtual-guest': return 'Virtual Guest Integration (Riverside.fm)';
                          case 'cinematic-trailer': return 'Cinematic Teaser Trailer (Vertical)';
                          default: return id.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
                        }
                      };

                      const addOnItems: { id: string; price: number }[] = [];
                      addOnItems.push({ id: 'raw-files', price: 0 });
                      if (sessionType === 'podcast') {
                        if (teleprompter) addOnItems.push({ id: 'teleprompter', price: 25 });
                        if (episodeCount > 0) addOnItems.push({ id: `editing-${episodeCount}-episodes`, price: calculateEditingCost(episodeCount) });
                        if (cinematicTrailer) addOnItems.push({ id: 'cinematic-trailer', price: 35 });
                        if (virtualGuest) addOnItems.push({ id: 'virtual-guest', price: 25 });
                      } else {
                        if (fullRecordingDelivery) addOnItems.push({ id: 'audio-sync', price: 25 });
                        if (teleprompter) addOnItems.push({ id: 'teleprompter', price: 25 });
                      }
                      const totalReels = basicReelCount + proReelCount + premiumReelCount;
                      if (basicReelCount > 0) addOnItems.push({ id: `basic-reels-${basicReelCount}`, price: basicReelCount * 15 });
                      if (proReelCount > 0) addOnItems.push({ id: `pro-reels-${proReelCount}`, price: proReelCount * 25 });
                      if (premiumReelCount > 0) addOnItems.push({ id: `premium-reels-${premiumReelCount}`, price: premiumReelCount * 40 });

                      let addOnsList = '';
                      addOnItems.forEach(addOn => {
                        const label = getAddOnLabel(addOn.id);
                        const priceTag = addOn.price === 0 ? 'INCLUDED' : `+$${addOn.price}`;
                        addOnsList += `• ${label}: ${priceTag}\n`;
                      });

                      const reelDetails = [];
                      if (basicReelCount > 0) reelDetails.push(`${basicReelCount} Basic`);
                      if (proReelCount > 0) reelDetails.push(`${proReelCount} Pro`);
                      if (premiumReelCount > 0) reelDetails.push(`${premiumReelCount} Premium`);

                      let packageDetails = `Session: ${sessionType === 'podcast' ? 'Podcast' : 'Content Batching'}\nHours: ${studioHours}\nEdited Episodes: ${episodeCount}\nReels: ${totalReels > 0 ? reelDetails.join(', ') : 'None'}\n\nAdd-Ons:\n${addOnsList}\nIMPORTANT: Raw Files are delivered unsynced unless Audio Sync service was purchased.`;

                      if (virtualGuest) {
                        packageDetails += `\n\n--- VIRTUAL GUEST SELECTED ---\nOur team will reach out to you within 24 hours to coordinate the technical setup for your remote guest.\n----------------------------------`;
                      }
                      
                      const templateParams = {
                        user_name: clientName,
                        user_email: clientEmail,
                        package_details: packageDetails,
                        total_price: `$${calculateTotal().toLocaleString()}`
                      };
                      
                      try {
                        await emailjs.send(EMAIL_SERVICE_ID, QUOTE_TEMPLATE_ID, templateParams, EMAIL_PUBLIC_KEY);
                        // Fire Google Ads conversion before redirect
                        if (typeof window.gtag_report_conversion === 'function') {
                          window.gtag_report_conversion("https://calendly.com/echostudiosfl/studio-session-deposit");
                        } else {
                          window.location.href = "https://calendly.com/echostudiosfl/studio-session-deposit";
                        }
                      } catch (error) {
                        console.error("Email failed:", error);
                        alert("There was an issue. Please try again or call us directly.");
                        setIsSubmitting(false);
                      }
                    }
                  }}
                  disabled={(!customReelSelected && (!agreedToTerms || !agreedToSms || !clientName.trim() || !clientEmail.trim())) || isSubmitting}
                  size="lg"
                  className={`px-10 py-6 text-base font-bold tracking-widest uppercase rounded-full transition-all ${
                    (customReelSelected || (agreedToTerms && agreedToSms && clientName.trim() && clientEmail.trim())) && !isSubmitting
                      ? "bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-500 hover:to-emerald-600 text-white"
                      : "bg-gray-700 text-gray-400 cursor-not-allowed opacity-60"
                  }`}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                      Processing...
                    </>
                  ) : (
                    <>
                      <Calendar className="w-5 h-5 mr-2" />
                      {customReelSelected ? "Submit Custom Request" : "Book This Session"}
                    </>
                  )}
                </Button>
                <p className="text-[10px] text-gray-500 text-center leading-relaxed mt-3">
                  By clicking submit, you agree to receive text messages. Message & data rates may apply. Message frequency varies. Reply STOP to unsubscribe.
                </p>
              </div>
            </div>
          </div>

          {/* Distributed To Section */}
          <div className="mt-16 pt-12 border-t border-white/10 px-4 sm:px-0">
            <p className="text-center text-sm text-gray-400 mb-6">
              Distributed to all major audio platforms:
            </p>
            <div className="flex items-center justify-center gap-4 sm:gap-8 md:gap-12 flex-wrap">
              <div className="flex flex-col items-center gap-2 text-gray-500 hover:text-[#1DB954] transition-colors cursor-pointer" title="Spotify">
                <SpotifyIcon />
                <span className="text-xs">Spotify</span>
              </div>
              <div className="flex flex-col items-center gap-2 text-gray-500 hover:text-[#872EC4] transition-colors cursor-pointer" title="Apple Podcasts">
                <ApplePodcastIcon />
                <span className="text-xs">Apple Podcasts</span>
              </div>
              <div className="flex flex-col items-center gap-2 text-gray-500 hover:text-[#FF0000] transition-colors cursor-pointer" title="YouTube Music">
                <YouTubeIcon />
                <span className="text-xs">YouTube Music</span>
              </div>
              <div className="flex flex-col items-center gap-2 text-gray-500 hover:text-[#00A8E1] transition-colors cursor-pointer" title="Amazon Music">
                <AmazonMusicIcon />
                <span className="text-xs">Amazon Music</span>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* Retainer Modal */}
      <AnimatePresence>
        {showRetainerModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
            onClick={() => {
              setShowRetainerModal(false);
              setActiveTab("one-time");
            }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#111] border border-white/10 rounded-2xl p-8 max-w-md w-full shadow-2xl"
            >
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-2xl font-bold text-white">Save Money on Retainer</h3>
                  <p className="text-gray-400 mt-2">Lock in discounted rates with a monthly package.</p>
                </div>
                <button
                  onClick={() => {
                    setShowRetainerModal(false);
                    setActiveTab("one-time");
                  }}
                  className="p-2 text-gray-400 hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              {/* Package Features */}
              <div className="mb-6 p-4 border border-white/10 rounded-lg bg-white/[0.02]">
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <Video className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                    <span className="text-white font-medium">Professional 4K Video & Audio</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Rss className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <span className="text-white font-medium">Full Management & Distribution</span>
                      <p className="text-xs text-gray-400 mt-1 leading-relaxed">
                        *We handle Video & Audio uploads to Spotify, Apple, YouTube, and all major platforms.
                        <br /><span className="text-emerald-500">+ Includes Custom Thumbnails for every episode.</span>
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Scissors className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                    <span className="text-white font-medium">Short-Form Clips (Vertical)</span>
                  </li>
                </ul>
              </div>

              {/* Distribution Platforms */}
              <div className="mb-6 p-4 border border-white/10 rounded-lg bg-white/[0.02]">
                <p className="text-xs font-semibold tracking-[0.15em] text-gray-400 uppercase text-center mb-4">
                  DISTRIBUTED TO:
                </p>
                <div className="flex items-center justify-center gap-6">
                  <div className="text-gray-400 hover:text-[#1DB954] transition-colors" title="Spotify">
                    <SpotifyIcon />
                  </div>
                  <div className="text-gray-400 hover:text-[#872EC4] transition-colors" title="Apple Podcasts">
                    <ApplePodcastIcon />
                  </div>
                  <div className="text-gray-400 hover:text-[#FF0000] transition-colors" title="YouTube Music">
                    <YouTubeIcon />
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <a
                  href="https://calendly.com/echostudiosfl/new-meeting"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => {
                    if (typeof window.gtag_report_conversion === 'function') {
                      window.gtag_report_conversion("https://calendly.com/echostudiosfl/new-meeting");
                    }
                  }}
                  className="block w-full p-4 border border-emerald-600 rounded-lg bg-emerald-600/10 text-center hover:bg-emerald-600/20 transition-colors"
                >
                  <span className="text-white font-bold">Book 15-Min Strategy Call</span>
                </a>
                <a
                  href="https://calendly.com/echostudiosfl/new-meeting"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => {
                    if (typeof window.gtag_report_conversion === 'function') {
                      window.gtag_report_conversion("https://calendly.com/echostudiosfl/new-meeting");
                    }
                  }}
                  className="block w-full p-4 border border-white/20 rounded-lg bg-white/5 text-center hover:bg-white/10 transition-colors"
                >
                  <span className="text-white font-bold">Book Studio Tour (In-Person)</span>
                </a>
                <Link
                  href="/custom-quote"
                  className="block w-full p-4 border border-white/20 rounded-lg bg-white/5 text-center hover:bg-white/10 transition-colors"
                  data-testid="link-podcast-package-builder"
                >
                  <span className="text-white font-bold">Podcast Package Builder</span>
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Booking Modal */}
      <AnimatePresence>
        {showBookingModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
            onClick={() => setShowBookingModal(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#111] border border-white/10 rounded-2xl p-8 max-w-md w-full shadow-2xl"
            >
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-2xl font-bold text-white">
                    {customReelSelected ? "Submit Custom Request" : "Complete Your Booking"}
                  </h3>
                  <p className="text-gray-400 mt-2">
                    {customReelSelected 
                      ? "Tell us about your production needs" 
                      : `Total: $${totalPrice} • Deposit: $${depositAmount}`
                    }
                  </p>
                </div>
                <button
                  onClick={() => setShowBookingModal(false)}
                  className="p-2 text-gray-400 hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <form onSubmit={handleSubmitBooking} className="space-y-4">
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                  <input
                    type="text"
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:border-emerald-600 focus:outline-none transition-colors"
                  />
                </div>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                  <input
                    type="email"
                    placeholder="Email Address"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:border-emerald-600 focus:outline-none transition-colors"
                  />
                </div>
                <div className="relative">
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                  <input
                    type="tel"
                    placeholder="Phone Number"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    required
                    className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:border-emerald-600 focus:outline-none transition-colors"
                  />
                </div>
                
                <Button
                  type="submit"
                  className="w-full bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-500 hover:to-emerald-600 text-white py-4 text-base font-bold tracking-widest uppercase rounded-full mt-6"
                >
                  {customReelSelected ? "Submit Request" : "Continue to Payment"}
                </Button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Trailer Example Modal */}
      <AnimatePresence>
        {showTrailerModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[300] flex items-center justify-center p-4 bg-black/90"
            onClick={() => setShowTrailerModal(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl aspect-video"
            >
              <button
                onClick={() => setShowTrailerModal(false)}
                className="absolute -top-12 right-0 p-2 text-white/70 hover:text-white transition-colors z-10"
              >
                <X className="w-8 h-8" />
              </button>
              <iframe
                src="https://www.youtube.com/embed/iMRkWi7aWpY?autoplay=1&rel=0"
                title="Cinematic Trailer Example"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                loading="lazy"
                className="w-full h-full rounded-xl"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
