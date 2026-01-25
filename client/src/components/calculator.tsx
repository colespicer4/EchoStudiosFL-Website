import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import { Check } from "lucide-react";

const PACKAGES = [
  { id: "starter", name: "Starter", price: 500, features: ["1-2 Camera Angles", "Basic Editing", "Audio Mix"] },
  { id: "professional", name: "Professional", price: 800, features: ["5-Angle 4K Setup", "Advanced Editing", "Broadcast Audio", "Color Grading"] },
  { id: "enterprise", name: "Enterprise", price: 1200, features: ["5-Angle 4K Setup", "Premium Editing", "Broadcast Audio", "Live Switching", "Teleprompter"] },
];

const ADD_ONS = [
  { id: "social-clips", name: "Social Media Clips (10x)", price: 200 },
  { id: "thumbnails", name: "Custom Thumbnails (5x)", price: 150 },
  { id: "transcription", name: "Full Transcription", price: 100 },
  { id: "rush-delivery", name: "Rush Delivery (48hrs)", price: 300 },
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
  const [selectedPackage, setSelectedPackage] = useState("professional");
  const [sessionCount, setSessionCount] = useState(4);
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>([]);
  const [totalPrice, setTotalPrice] = useState(0);

  useEffect(() => {
    const pkg = PACKAGES.find(p => p.id === selectedPackage);
    if (!pkg) return;

    const basePrice = pkg.price * sessionCount;
    const addOnsPrice = selectedAddOns.reduce((sum, addOnId) => {
      const addOn = ADD_ONS.find(a => a.id === addOnId);
      return sum + (addOn?.price || 0);
    }, 0);

    setTotalPrice(basePrice + addOnsPrice);
  }, [selectedPackage, sessionCount, selectedAddOns]);

  const toggleAddOn = (addOnId: string) => {
    setSelectedAddOns(prev =>
      prev.includes(addOnId)
        ? prev.filter(id => id !== addOnId)
        : [...prev, addOnId]
    );
  };

  const handleBookNow = () => {
    onBookNow({
      packageType: selectedPackage,
      sessionCount,
      addOns: selectedAddOns,
      totalPrice,
    });
  };

  return (
    <div className="space-y-12">
      {/* Package Selection */}
      <div className="space-y-6">
        <h3 className="text-xs font-display font-semibold tracking-[0.3em] text-emerald-500 uppercase text-center">
          Select Your Package
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {PACKAGES.map((pkg, index) => (
            <motion.button
              key={pkg.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              onClick={() => setSelectedPackage(pkg.id)}
              className={`p-6 border rounded-sm text-left transition-all group ${
                selectedPackage === pkg.id
                  ? "border-emerald-600 bg-emerald-600/10"
                  : "border-white/10 bg-white/[0.02] hover:border-white/20"
              }`}
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h4 className="text-lg font-bold text-ice-white mb-1">{pkg.name}</h4>
                  <p className="text-2xl font-bold text-emerald-500">${pkg.price}<span className="text-sm text-platinum/40">/session</span></p>
                </div>
                {selectedPackage === pkg.id && (
                  <div className="w-6 h-6 rounded-full bg-emerald-600 flex items-center justify-center">
                    <Check className="w-4 h-4 text-white" />
                  </div>
                )}
              </div>
              <ul className="space-y-2">
                {pkg.features.map((feature, idx) => (
                  <li key={idx} className="text-sm text-platinum/60 flex items-start gap-2">
                    <span className="text-emerald-500 mt-0.5">•</span>
                    {feature}
                  </li>
                ))}
              </ul>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Session Count Slider */}
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <Label className="text-sm font-medium text-platinum">Sessions per Month</Label>
          <span className="text-2xl font-bold text-ice-white">{sessionCount}</span>
        </div>
        <Slider
          value={[sessionCount]}
          onValueChange={([value]) => setSessionCount(value)}
          min={1}
          max={12}
          step={1}
          className="w-full"
        />
        <p className="text-xs text-platinum/40 text-center">Bulk discount applied at 6+ sessions</p>
      </div>

      {/* Add-Ons */}
      <div className="space-y-4">
        <h3 className="text-xs font-display font-semibold tracking-[0.3em] text-emerald-500 uppercase text-center">
          Add-Ons
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {ADD_ONS.map((addOn) => (
            <div
              key={addOn.id}
              onClick={() => toggleAddOn(addOn.id)}
              className={`p-4 border rounded-sm text-left transition-all flex items-start gap-3 cursor-pointer ${
                selectedAddOns.includes(addOn.id)
                  ? "border-emerald-600 bg-emerald-600/5"
                  : "border-white/10 bg-white/[0.02] hover:border-white/20"
              }`}
            >
              <Checkbox
                checked={selectedAddOns.includes(addOn.id)}
                className="mt-1 pointer-events-none"
              />
              <div className="flex-1">
                <h4 className="text-sm font-medium text-ice-white mb-1">{addOn.name}</h4>
                <p className="text-lg font-bold text-emerald-500">+${addOn.price}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Total & CTA */}
      <div className="border-t border-white/10 pt-8 space-y-6">
        <div className="flex justify-between items-end">
          <div>
            <p className="text-xs text-platinum/60 uppercase tracking-widest mb-2">Estimated Monthly Total</p>
            <p className="text-5xl font-bold text-ice-white">${totalPrice.toLocaleString()}</p>
          </div>
          <Button
            onClick={handleBookNow}
            size="lg"
            className="bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-500 hover:to-emerald-600 text-white px-10 py-6 text-base font-bold tracking-widest uppercase rounded-none"
          >
            Book Now
          </Button>
        </div>
      </div>
    </div>
  );
}
