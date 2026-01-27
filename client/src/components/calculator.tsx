import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Check, Mic, Film, Plus, Minus, X, Calendar, Phone, Mail, User } from "lucide-react";

const REEL_TIERS = [
  { id: "basic", name: "Basic", price: 15, description: "Simple cuts & captions" },
  { id: "pro", name: "Pro", price: 25, description: "Transitions & effects" },
  { id: "premium", name: "Premium", price: 40, description: "Full viral treatment" },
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
  
  // Add-ons
  const [syncedAudio, setSyncedAudio] = useState(false);
  const [teleprompter, setTeleprompter] = useState(false);
  const [episodeCount, setEpisodeCount] = useState(0);
  
  // Reels
  const [selectedReelTier, setSelectedReelTier] = useState<string | null>(null);
  const [reelCount, setReelCount] = useState(0);
  
  // Booking form
  const [formData, setFormData] = useState({ name: "", email: "", phone: "" });

  // Calculate hourly cost with progressive discount
  const calculateHourlyCost = (hours: number): number => {
    let total = 0;
    for (let i = 1; i <= hours; i++) {
      if (i === 1) total += 200;
      else if (i === 2) total += 180;
      else total += 160;
    }
    return total;
  };

  // Calculate total
  const calculateTotal = (): number => {
    let total = calculateHourlyCost(studioHours);
    
    // Add-ons
    if (syncedAudio) total += 25;
    if (teleprompter) total += 25;
    total += episodeCount * 50;
    
    // Reels
    if (selectedReelTier && reelCount > 0) {
      const tier = REEL_TIERS.find(t => t.id === selectedReelTier);
      if (tier) total += tier.price * reelCount;
    }
    
    return total;
  };

  const totalPrice = calculateTotal();
  const depositAmount = 100;

  const handleBookSession = () => {
    setShowBookingModal(true);
  };

  const handleSubmitBooking = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Pass booking config to parent
    onBookNow({
      packageType: sessionType,
      sessionCount: studioHours,
      addOns: [
        ...(syncedAudio ? ['synced-audio'] : []),
        ...(teleprompter ? ['teleprompter'] : []),
        ...(episodeCount > 0 ? [`editing-${episodeCount}-episodes`] : []),
        ...(selectedReelTier && reelCount > 0 ? [`${selectedReelTier}-reels-${reelCount}`] : []),
      ],
      totalPrice,
    });
    
    alert('Redirecting to Stripe...');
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
            <div className="grid grid-cols-2 gap-4">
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
                  <p className="text-xs text-gray-500 mt-1">Hour 1: $200 • Hour 2: $180 • Hour 3+: $160</p>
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
                  <span className="text-white font-medium">Raw Files Only</span>
                </div>
                <span className="text-emerald-500 font-bold">Included</span>
              </div>

              {/* Synced Audio */}
              <button
                onClick={() => setSyncedAudio(!syncedAudio)}
                className={`w-full p-4 border rounded-lg flex items-center justify-between transition-all ${
                  syncedAudio
                    ? "border-emerald-600 bg-emerald-600/10"
                    : "border-white/10 bg-white/[0.02] hover:border-white/20"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                    syncedAudio ? "bg-emerald-600" : "border border-white/30"
                  }`}>
                    {syncedAudio && <Check className="w-4 h-4 text-white" />}
                  </div>
                  <span className="text-white font-medium">Synced Audio & Video</span>
                </div>
                <span className={syncedAudio ? "text-emerald-500 font-bold" : "text-gray-400"}>+$25</span>
              </button>

              {/* Teleprompter */}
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

              {/* Full Podcast Editing */}
              <div className={`p-4 border rounded-lg transition-all ${
                episodeCount > 0
                  ? "border-emerald-600 bg-emerald-600/10"
                  : "border-white/10 bg-white/[0.02]"
              }`}>
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-white font-medium">Full Podcast Editing</span>
                    <p className="text-sm text-gray-400 mt-1">$50 per episode</p>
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
                {episodeCount > 0 && (
                  <div className="flex justify-end mt-3 pt-3 border-t border-white/10">
                    <span className="text-emerald-500 font-bold">+${episodeCount * 50}</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Step 4: Reels */}
          <div className="space-y-4">
            <h4 className="text-xs font-display font-semibold tracking-[0.2em] text-gray-400 uppercase">
              Step 4: Add Viral Reels (Up to 60s)
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {REEL_TIERS.map((tier) => (
                <button
                  key={tier.id}
                  onClick={() => {
                    if (selectedReelTier === tier.id) {
                      setSelectedReelTier(null);
                      setReelCount(0);
                    } else {
                      setSelectedReelTier(tier.id);
                      if (reelCount === 0) setReelCount(1);
                    }
                  }}
                  className={`relative p-6 border rounded-lg text-left transition-all ${
                    selectedReelTier === tier.id
                      ? "border-emerald-600 bg-emerald-600/10"
                      : "border-white/10 bg-white/[0.02] hover:border-white/20"
                  }`}
                >
                  {selectedReelTier === tier.id && (
                    <div className="absolute top-3 right-3">
                      <div className="w-6 h-6 rounded-full bg-emerald-600 flex items-center justify-center">
                        <Check className="w-4 h-4 text-white" />
                      </div>
                    </div>
                  )}
                  {/* Video Placeholder */}
                  <div className="aspect-[9/16] bg-black/50 rounded-lg mb-4 flex items-center justify-center border border-white/10">
                    <Film className="w-8 h-8 text-gray-600" />
                  </div>
                  <div className="flex items-start justify-between">
                    <div>
                      <h5 className="text-lg font-bold text-white">{tier.name}</h5>
                      <p className="text-sm text-gray-400">{tier.description}</p>
                    </div>
                    <span className="text-xl font-bold text-emerald-500">${tier.price}</span>
                  </div>
                </button>
              ))}
            </div>
            
            {selectedReelTier && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                className="p-4 border border-white/10 rounded-lg bg-white/[0.02] flex items-center justify-between"
              >
                <span className="text-white font-medium">How many reels?</span>
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => {
                      const newCount = Math.max(0, reelCount - 1);
                      setReelCount(newCount);
                      if (newCount === 0) setSelectedReelTier(null);
                    }}
                    className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white/10 transition-colors"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="text-2xl font-bold text-white w-12 text-center">{reelCount}</span>
                  <button
                    onClick={() => setReelCount(reelCount + 1)}
                    className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white/10 transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            )}
          </div>

          {/* Sticky Footer - Totals */}
          <div className="sticky bottom-0 bg-[#0a0a0a] border-t border-white/10 -mx-8 md:-mx-12 px-8 md:px-12 py-6 mt-12">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-widest mb-1">Estimated Total</p>
                <p className="text-4xl md:text-5xl font-bold text-white">${totalPrice.toLocaleString()}</p>
                <p className="text-sm text-emerald-500 font-medium mt-2">Due Today: ${depositAmount}.00</p>
                <p className="text-xs text-gray-500 mt-1">Must cancel 24hrs in advance or deposit is non-refundable.</p>
              </div>
              <Button
                onClick={handleBookSession}
                size="lg"
                className="bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-500 hover:to-emerald-600 text-white px-10 py-6 text-base font-bold tracking-widest uppercase rounded-full"
              >
                <Calendar className="w-5 h-5 mr-2" />
                Book Session
              </Button>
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
              
              <div className="space-y-4">
                <a
                  href="https://calendly.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full p-4 border border-emerald-600 rounded-lg bg-emerald-600/10 text-center hover:bg-emerald-600/20 transition-colors"
                >
                  <span className="text-white font-bold">Book 15-Min Strategy Call</span>
                </a>
                <a
                  href="https://calendly.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full p-4 border border-white/20 rounded-lg bg-white/5 text-center hover:bg-white/10 transition-colors"
                >
                  <span className="text-white font-bold">Book Studio Tour</span>
                </a>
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
                  <h3 className="text-2xl font-bold text-white">Complete Your Booking</h3>
                  <p className="text-gray-400 mt-2">Total: ${totalPrice} • Deposit: ${depositAmount}</p>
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
                  Continue to Payment
                </Button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
