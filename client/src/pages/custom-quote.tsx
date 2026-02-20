import { useState, useMemo, useRef } from "react";
import emailjs from "@emailjs/browser";

import pricingClip1 from "@assets/pricing-clip-1_1769737100496.mp4";
import pricingClip2 from "@assets/pricing-clip-2_1769737100496.mp4";
import pricingClip3 from "@assets/pricing-clip-3_1769737100496.mp4";
import pricingClip4 from "@assets/pricing-clip-4_1769970765358.mp4";
import pricingClip5 from "@assets/pricing-clip-5_1769970765358.mp4";

const EMAIL_SERVICE_ID = "service_g7ilun9";
const QUOTE_TEMPLATE_ID = "template_bv2shh7";
const EMAIL_PUBLIC_KEY = "_6YZqkZ7FfbtMwD4G";

function calculateSessionCost(hours: number): number {
  if (hours <= 0) return 0;
  let total = 195;
  if (hours >= 2) total += 175;
  for (let i = 3; i <= hours; i++) total += 150;
  return total;
}

const clipExamples = [
  { src: pricingClip1, label: "Talking Head" },
  { src: pricingClip2, label: "Dynamic Cut" },
  { src: pricingClip3, label: "Cinematic Style" },
  { src: pricingClip4, label: "Highlight Reel" },
  { src: pricingClip5, label: "Social Hook" },
];

export default function CustomQuote() {
  const [studioHours, setStudioHours] = useState(1);
  const [episodeCount, setEpisodeCount] = useState(0);
  const [addOns, setAddOns] = useState({
    rawFiles: true,
    virtualGuest: false,
    cinematicTrailer: false,
    teleprompter: false,
  });
  const [showVirtualGuestInfo, setShowVirtualGuestInfo] = useState(false);
  const [showTrailerModal, setShowTrailerModal] = useState(false);
  const [showTrailerInfo, setShowTrailerInfo] = useState(false);
  const [activeClipIndex, setActiveClipIndex] = useState<number | null>(null);
  const clipRefs = useRef<(HTMLVideoElement | null)[]>([]);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const sessionCost = useMemo(() => calculateSessionCost(studioHours), [studioHours]);
  const editingCost = useMemo(() => episodeCount * 50, [episodeCount]);
  const addOnsCost = useMemo(() => {
    let cost = 0;
    if (addOns.virtualGuest) cost += 25;
    if (addOns.cinematicTrailer) cost += 35;
    if (addOns.teleprompter) cost += 25;
    return cost;
  }, [addOns]);
  const totalPrice = sessionCost + editingCost + addOnsCost;

  const toggleAddOn = (key: keyof typeof addOns) => {
    if (key === "rawFiles") return;
    setAddOns((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleClipClick = (index: number) => {
    const video = clipRefs.current[index];
    if (!video) return;
    if (activeClipIndex === index) {
      video.pause();
      video.muted = true;
      setActiveClipIndex(null);
    } else {
      if (activeClipIndex !== null) {
        const prev = clipRefs.current[activeClipIndex];
        if (prev) { prev.pause(); prev.muted = true; }
      }
      video.muted = false;
      video.play();
      setActiveClipIndex(index);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) {
      setError("Please fill in your name and email.");
      return;
    }
    setSubmitting(true);
    setError("");

    const selectedAddOns = Object.entries(addOns)
      .filter(([, v]) => v)
      .map(([k]) => {
        const labels: Record<string, string> = {
          rawFiles: "Raw Files (Included)",
          virtualGuest: "Virtual Guest ($25)",
          cinematicTrailer: "Cinematic Trailer ($35)",
          teleprompter: "Teleprompter ($25)",
        };
        return labels[k] || k;
      });

    const breakdownLines = [
      `Studio Session: ${studioHours} hr${studioHours > 1 ? "s" : ""} — $${sessionCost}`,
      episodeCount > 0 ? `Podcast Editing: ${episodeCount} episode${episodeCount > 1 ? "s" : ""} × $50 — $${editingCost}` : null,
      selectedAddOns.length > 0 ? `Add-Ons: ${selectedAddOns.join(", ")} — $${addOnsCost}` : null,
      `Total: $${totalPrice}`,
    ]
      .filter(Boolean)
      .join("\n");

    const virtualGuestNote = addOns.virtualGuest
      ? "\n\n⚡ Virtual Guest selected — a coordination email will be sent 24 hours before the session."
      : "";

    try {
      await emailjs.send(
        EMAIL_SERVICE_ID,
        QUOTE_TEMPLATE_ID,
        {
          from_name: name,
          from_email: email,
          phone: "N/A",
          company: "Custom Quote",
          package_type: "Custom Quote Builder",
          session_count: studioHours,
          total_price: totalPrice,
          message: `${breakdownLines}${virtualGuestNote}\n\nClient Notes:\n${notes || "(none)"}`,
        },
        EMAIL_PUBLIC_KEY
      );
      setSubmitted(true);
    } catch {
      setError("Something went wrong. Please try again or email us directly at info@echostudiosfl.com");
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center px-4">
        <div className="max-w-md w-full text-center space-y-6">
          <div className="w-16 h-16 rounded-full bg-emerald-500/20 flex items-center justify-center mx-auto">
            <svg className="w-8 h-8 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-white" data-testid="text-success-title">Quote Submitted!</h2>
          <p className="text-gray-400" data-testid="text-success-message">
            We received your custom quote request for <span className="text-emerald-400 font-semibold">${totalPrice}</span>.
            We'll get back to you shortly at <span className="text-white">{email}</span>.
          </p>
          <a
            href="/"
            className="inline-block mt-4 px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg transition-colors font-medium"
            data-testid="link-back-home"
          >
            Back to Echo Studios
          </a>
        </div>
      </div>
    );
  }

  const QuestionIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-3.5 h-3.5">
      <path fillRule="evenodd" d="M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0ZM8.94 6.94a.75.75 0 1 1-1.061-1.061 3 3 0 1 1 2.871 5.026v.345a.75.75 0 0 1-1.5 0v-.5c0-.72.57-1.172 1.081-1.287A1.5 1.5 0 1 0 8.94 6.94ZM10 15a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z" clipRule="evenodd" />
    </svg>
  );

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="max-w-6xl mx-auto px-4 py-12 sm:py-16">
        <div className="text-center mb-10">
          <h1 className="text-3xl sm:text-4xl font-bold mb-2" data-testid="text-page-title">
            <span className="text-emerald-400">Echo Studios</span> — Custom Quote
          </h1>
          <p className="text-gray-400 text-sm sm:text-base" data-testid="text-page-subtitle">
            Build your podcast package below and submit for a personalized quote.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Left: Controls */}
          <div className="lg:col-span-3 space-y-6">
            {/* Studio Hours */}
            <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6" data-testid="section-studio-hours">
              <h3 className="text-lg font-semibold text-emerald-400 mb-1">Podcast Session (Hours)</h3>
              <p className="text-xs text-gray-500 mb-4">1st hr $195 · 2nd hr $175 · 3rd hr+ $150 each</p>
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setStudioHours((h) => Math.max(1, h - 1))}
                  className="w-10 h-10 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-white text-xl font-bold flex items-center justify-center transition-colors"
                  data-testid="button-hours-minus"
                >
                  −
                </button>
                <span className="text-3xl font-bold w-12 text-center" data-testid="text-hours-value">{studioHours}</span>
                <button
                  onClick={() => setStudioHours((h) => Math.min(10, h + 1))}
                  className="w-10 h-10 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-white text-xl font-bold flex items-center justify-center transition-colors"
                  data-testid="button-hours-plus"
                >
                  +
                </button>
                <span className="text-gray-400 ml-2" data-testid="text-session-cost">${sessionCost}</span>
              </div>
            </div>

            {/* Editing */}
            <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6" data-testid="section-editing">
              <h3 className="text-lg font-semibold text-emerald-400 mb-1">Podcast Editing</h3>
              <p className="text-xs text-gray-500 mb-4">$50 per episode — full post-production</p>
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setEpisodeCount((c) => Math.max(0, c - 1))}
                  className="w-10 h-10 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-white text-xl font-bold flex items-center justify-center transition-colors"
                  data-testid="button-episodes-minus"
                >
                  −
                </button>
                <span className="text-3xl font-bold w-12 text-center" data-testid="text-episodes-value">{episodeCount}</span>
                <button
                  onClick={() => setEpisodeCount((c) => Math.min(20, c + 1))}
                  className="w-10 h-10 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-white text-xl font-bold flex items-center justify-center transition-colors"
                  data-testid="button-episodes-plus"
                >
                  +
                </button>
                <span className="text-gray-400 ml-2" data-testid="text-editing-cost">{episodeCount > 0 ? `$${editingCost}` : "—"}</span>
              </div>
            </div>

            {/* Add-Ons */}
            <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6" data-testid="section-addons">
              <h3 className="text-lg font-semibold text-emerald-400 mb-4">Add-Ons</h3>
              <div className="space-y-3">
                {/* Raw Files - always included */}
                <div className="flex items-center justify-between p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/30 cursor-default" data-testid="addon-rawFiles">
                  <div className="flex items-center gap-3">
                    <input type="checkbox" checked readOnly disabled className="w-4 h-4 rounded accent-emerald-500" />
                    <span className="text-white text-sm font-medium">Raw Files</span>
                  </div>
                  <span className="text-sm text-emerald-400">Included</span>
                </div>

                {/* Virtual Guest with ? tooltip */}
                <div
                  className={`p-3 rounded-lg transition-colors border ${
                    addOns.virtualGuest ? "bg-emerald-500/10 border-emerald-500/30" : "bg-zinc-800/50 border-zinc-700/50 hover:border-zinc-600"
                  }`}
                  data-testid="addon-virtualGuest"
                >
                  <label className="flex items-center justify-between cursor-pointer">
                    <div className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        checked={addOns.virtualGuest}
                        onChange={() => toggleAddOn("virtualGuest")}
                        className="w-4 h-4 rounded border-zinc-600 text-emerald-500 focus:ring-emerald-500 bg-zinc-700 accent-emerald-500"
                        data-testid="checkbox-virtualGuest"
                      />
                      <span className="text-white text-sm font-medium">Virtual Guest</span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          setShowVirtualGuestInfo(!showVirtualGuestInfo);
                        }}
                        className="inline-flex items-center gap-1 text-emerald-500 text-xs hover:text-emerald-400"
                        data-testid="button-virtual-guest-info"
                      >
                        <QuestionIcon />
                        <span>More Info</span>
                      </button>
                    </div>
                    <span className="text-sm text-gray-400">$25</span>
                  </label>
                  <p className="text-xs text-emerald-400 mt-2 ml-7">
                    Includes automated remote connection setup email 24h prior.
                  </p>
                  <p className="text-xs text-gray-400 mt-1 ml-7">
                    Connect with remote guests on a dedicated studio monitor via Riverside.fm.
                  </p>
                  {showVirtualGuestInfo && (
                    <div className="mt-3 ml-7 p-3 bg-white/5 border border-white/10 rounded-lg" data-testid="virtual-guest-info-panel">
                      <p className="text-xs text-gray-300">
                        Your guest appears on a 50" TV across from you for natural eye contact. Our technician handles the Riverside.fm connection, audio mix, and setup before recording starts.
                      </p>
                    </div>
                  )}
                </div>

                {/* Cinematic Trailer with (See Example) + ? */}
                <div
                  className={`p-3 rounded-lg transition-colors border ${
                    addOns.cinematicTrailer ? "bg-emerald-500/10 border-emerald-500/30" : "bg-zinc-800/50 border-zinc-700/50 hover:border-zinc-600"
                  }`}
                  data-testid="addon-cinematicTrailer"
                >
                  <label className="flex items-center justify-between cursor-pointer">
                    <div className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        checked={addOns.cinematicTrailer}
                        onChange={() => toggleAddOn("cinematicTrailer")}
                        className="w-4 h-4 rounded border-zinc-600 text-emerald-500 focus:ring-emerald-500 bg-zinc-700 accent-emerald-500"
                        data-testid="checkbox-cinematicTrailer"
                      />
                      <span className="text-white text-sm font-medium">Cinematic Trailer</span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          setShowTrailerModal(true);
                        }}
                        className="text-emerald-500 text-xs underline hover:text-emerald-400"
                        data-testid="button-trailer-example"
                      >
                        (See Example)
                      </button>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          setShowTrailerInfo(!showTrailerInfo);
                        }}
                        className="inline-flex items-center gap-1 text-emerald-500 text-xs hover:text-emerald-400"
                        data-testid="button-trailer-info"
                      >
                        <QuestionIcon />
                        <span>More Info</span>
                      </button>
                    </div>
                    <span className="text-sm text-gray-400">$35</span>
                  </label>
                  <p className="text-xs text-gray-400 mt-2 ml-7">
                    A high-energy 30-60 second highlight reel edited to music. Perfect for promoting your episode on Instagram & TikTok.
                  </p>
                  {showTrailerInfo && (
                    <div className="mt-3 ml-7 p-3 bg-white/5 border border-white/10 rounded-lg" data-testid="trailer-info-panel">
                      <p className="text-xs text-gray-300">
                        We take the best moments from your recording and edit them into a fast-paced trailer with background music and transitions.
                      </p>
                    </div>
                  )}
                </div>

                {/* Teleprompter */}
                <div
                  className={`p-3 rounded-lg transition-colors border ${
                    addOns.teleprompter ? "bg-emerald-500/10 border-emerald-500/30" : "bg-zinc-800/50 border-zinc-700/50 hover:border-zinc-600"
                  }`}
                  data-testid="addon-teleprompter"
                >
                  <label className="flex items-center justify-between cursor-pointer">
                    <div className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        checked={addOns.teleprompter}
                        onChange={() => toggleAddOn("teleprompter")}
                        className="w-4 h-4 rounded border-zinc-600 text-emerald-500 focus:ring-emerald-500 bg-zinc-700 accent-emerald-500"
                        data-testid="checkbox-teleprompter"
                      />
                      <span className="text-white text-sm font-medium">Teleprompter</span>
                    </div>
                    <span className="text-sm text-gray-400">$25</span>
                  </label>
                  {addOns.teleprompter && (
                    <div className="mt-3 ml-7 rounded-lg overflow-hidden border border-white/10">
                      <img
                        src="/teleprompter-setup.jpg"
                        alt="Echo Studios professional teleprompter setup"
                        className="w-full h-auto object-cover"
                        style={{ maxHeight: "200px" }}
                      />
                      <p className="text-xs text-gray-400 text-center py-2 bg-white/[0.03]">
                        Our professional teleprompter setup.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Podcast Clips — Visual Examples (no prices) */}
            <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6" data-testid="section-clips">
              <h3 className="text-lg font-semibold text-emerald-400 mb-1">Podcast Clips</h3>
              <p className="text-xs text-gray-500 mb-4">
                Here's a look at the different clip editing styles we offer. Tap any clip to preview.
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {clipExamples.map((clip, i) => (
                  <div
                    key={i}
                    className="relative rounded-lg overflow-hidden border border-zinc-700 cursor-pointer hover:border-emerald-500/50 transition-colors group"
                    onClick={() => handleClipClick(i)}
                    data-testid={`clip-example-${i}`}
                  >
                    <div className="aspect-[9/16]">
                      <video
                        ref={(el) => { clipRefs.current[i] = el; }}
                        src={clip.src}
                        muted
                        loop
                        playsInline
                        preload="metadata"
                        className="w-full h-full object-cover"
                        onMouseEnter={(e) => { if (activeClipIndex !== i) { (e.target as HTMLVideoElement).play(); } }}
                        onMouseLeave={(e) => { if (activeClipIndex !== i) { (e.target as HTMLVideoElement).pause(); (e.target as HTMLVideoElement).currentTime = 0; } }}
                      />
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-2">
                      <span className="text-xs text-white font-medium">{clip.label}</span>
                    </div>
                    {activeClipIndex === i && (
                      <div className="absolute top-2 right-2">
                        <span className="px-1.5 py-0.5 bg-emerald-600 text-white text-[10px] rounded font-bold uppercase">Playing</span>
                      </div>
                    )}
                    {activeClipIndex !== i && (
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <div className="w-10 h-10 bg-black/60 rounded-full flex items-center justify-center">
                          <svg className="w-5 h-5 text-white ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M8 5v14l11-7z" />
                          </svg>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Submit Form */}
            <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6" data-testid="section-form">
              <h3 className="text-lg font-semibold text-emerald-400 mb-4">Submit Your Quote</h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm text-gray-400 mb-1">Name *</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-emerald-500 transition-colors"
                    data-testid="input-name"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-1">Email *</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@email.com"
                    className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-emerald-500 transition-colors"
                    data-testid="input-email"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-1">Notes</label>
                  <textarea
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Anything we should know about your project?"
                    rows={3}
                    className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-emerald-500 transition-colors resize-none"
                    data-testid="input-notes"
                  />
                </div>
                {error && <p className="text-red-400 text-sm" data-testid="text-error">{error}</p>}
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 disabled:bg-zinc-700 disabled:text-gray-500 text-white font-semibold rounded-lg transition-colors"
                  data-testid="button-submit-quote"
                >
                  {submitting ? "Sending..." : `Submit Quote — $${totalPrice}`}
                </button>
              </form>
            </div>
          </div>

          {/* Right: Sticky Summary */}
          <div className="lg:col-span-2">
            <div className="sticky top-8 bg-zinc-900 border border-zinc-800 rounded-xl p-6 space-y-4" data-testid="section-summary">
              <h3 className="text-lg font-semibold text-white">Estimated Total</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between text-gray-300">
                  <span>Studio Session ({studioHours} hr{studioHours > 1 ? "s" : ""})</span>
                  <span className="text-white font-medium" data-testid="text-summary-session">${sessionCost}</span>
                </div>
                {episodeCount > 0 && (
                  <div className="flex justify-between text-gray-300">
                    <span>Editing ({episodeCount} ep{episodeCount > 1 ? "s" : ""})</span>
                    <span className="text-white font-medium" data-testid="text-summary-editing">${editingCost}</span>
                  </div>
                )}
                {addOnsCost > 0 && (
                  <div className="flex justify-between text-gray-300">
                    <span>Add-Ons</span>
                    <span className="text-white font-medium" data-testid="text-summary-addons">${addOnsCost}</span>
                  </div>
                )}
                <div className="border-t border-zinc-700 pt-3 flex justify-between">
                  <span className="text-white font-semibold">Total</span>
                  <span className="text-emerald-400 text-xl font-bold" data-testid="text-summary-total">${totalPrice}</span>
                </div>
              </div>

              {(addOns.virtualGuest || addOns.cinematicTrailer || addOns.teleprompter) && (
                <div className="border-t border-zinc-700 pt-3">
                  <p className="text-xs text-gray-500 mb-2">Add-on details:</p>
                  <div className="space-y-1 text-xs text-gray-400">
                    <div className="flex justify-between"><span>Raw Files</span><span className="text-emerald-400">Included</span></div>
                    {addOns.virtualGuest && <div className="flex justify-between"><span>Virtual Guest</span><span>$25</span></div>}
                    {addOns.cinematicTrailer && <div className="flex justify-between"><span>Cinematic Trailer</span><span>$35</span></div>}
                    {addOns.teleprompter && <div className="flex justify-between"><span>Teleprompter</span><span>$25</span></div>}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Cinematic Trailer Example Modal */}
      {showTrailerModal && (
        <div
          className="fixed inset-0 z-[300] flex items-center justify-center p-4 bg-black/90"
          onClick={() => setShowTrailerModal(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl aspect-video"
          >
            <button
              onClick={() => setShowTrailerModal(false)}
              className="absolute -top-12 right-0 p-2 text-white/70 hover:text-white transition-colors z-10"
              data-testid="button-close-trailer-modal"
            >
              <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            <iframe
              src="https://www.youtube.com/embed/iMRkWi7aWpY?autoplay=1&rel=0"
              title="Cinematic Trailer Example"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              loading="lazy"
              className="w-full h-full rounded-xl"
            />
          </div>
        </div>
      )}
    </div>
  );
}
