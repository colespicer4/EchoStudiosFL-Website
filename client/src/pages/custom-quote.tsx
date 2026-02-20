import { useState, useMemo, useRef } from "react";
import emailjs from "@emailjs/browser";

import pricingClip1 from "@assets/pricing-clip-1_1769737100496.mp4";
import pricingClip2 from "@assets/pricing-clip-2_1769737100496.mp4";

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

function calculateClipsCost(count: number): number {
  if (count <= 0) return 0;
  if (count <= 2) return count * 15;
  return count * 12;
}

const clipExamples = [
  { src: pricingClip1, description: "Simple cuts & captions" },
  { src: pricingClip2, description: "Transitions & effects" },
];

const QuestionIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-3.5 h-3.5">
    <path fillRule="evenodd" d="M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0ZM8.94 6.94a.75.75 0 1 1-1.061-1.061 3 3 0 1 1 2.871 5.026v.345a.75.75 0 0 1-1.5 0v-.5c0-.72.57-1.172 1.081-1.287A1.5 1.5 0 1 0 8.94 6.94ZM10 15a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z" clipRule="evenodd" />
  </svg>
);

export default function CustomQuote() {
  // Step 1: The Basics
  const [studioHours, setStudioHours] = useState(1);
  const [episodeCount, setEpisodeCount] = useState(1);

  // Step 2: Post-Production (multiply by episodes)
  const [fullEdit, setFullEdit] = useState(false);
  const [cinematicTrailer, setCinematicTrailer] = useState(false);
  const [uploadDistribution, setUploadDistribution] = useState(false);

  // Step 3: Studio Add-ons & Clips
  const [teleprompter, setTeleprompter] = useState(false);
  const [showTeleprompterInfo, setShowTeleprompterInfo] = useState(false);
  const [clipCount, setClipCount] = useState(0);

  const [activeClipIndex, setActiveClipIndex] = useState<number | null>(null);
  const clipRefs = useRef<(HTMLVideoElement | null)[]>([]);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  // Costs
  const sessionCost = useMemo(() => calculateSessionCost(studioHours), [studioHours]);
  const sessionSavings = useMemo(() => {
    if (studioHours < 2) return 0;
    return studioHours * 195 - sessionCost;
  }, [studioHours, sessionCost]);

  const editCost = fullEdit ? 50 * episodeCount : 0;
  const trailerCost = cinematicTrailer ? 35 * episodeCount : 0;
  const uploadCost = uploadDistribution ? 20 * episodeCount : 0;
  const teleprompterCost = teleprompter ? 25 : 0;

  const clipsCost = useMemo(() => calculateClipsCost(clipCount), [clipCount]);
  const clipsPerUnit = clipCount >= 3 ? 12 : 15;
  const clipsSavings = clipCount >= 3 ? clipCount * (15 - 12) : 0;

  const totalPrice = sessionCost + editCost + trailerCost + uploadCost + teleprompterCost + clipsCost;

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

    const breakdownLines = [
      `Studio Time: ${studioHours} hr${studioHours > 1 ? "s" : ""} — $${sessionCost}${sessionSavings > 0 ? ` (saved $${sessionSavings})` : ""}`,
      `Episodes Recorded: ${episodeCount}`,
      fullEdit ? `Full Podcast Edit (x${episodeCount}) — $${editCost}` : null,
      cinematicTrailer ? `Cinematic Trailer (x${episodeCount}) — $${trailerCost}` : null,
      uploadDistribution ? `Upload & Distribution (x${episodeCount}) — $${uploadCost}` : null,
      teleprompter ? `Teleprompter Setup — $25` : null,
      clipCount > 0 ? `Short-Form Clips: ${clipCount} x $${clipsPerUnit} — $${clipsCost}${clipsSavings > 0 ? ` (saved $${clipsSavings})` : ""}` : null,
      `\nEstimated Total: $${totalPrice}`,
    ]
      .filter(Boolean)
      .join("\n");

    try {
      await emailjs.send(
        EMAIL_SERVICE_ID,
        QUOTE_TEMPLATE_ID,
        {
          from_name: name,
          from_email: email,
          phone: phone || "N/A",
          company: "Custom Quote",
          package_type: "Podcast Package Builder",
          session_count: studioHours,
          total_price: totalPrice,
          message: `${breakdownLines}\n\nClient Notes:\n${notes || "(none)"}`,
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

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="max-w-6xl mx-auto px-4 py-12 sm:py-16">
        <div className="text-center mb-10">
          <h1 className="text-3xl sm:text-4xl font-bold mb-2" data-testid="text-page-title">
            <span className="text-emerald-400">Echo Studios</span> — Podcast Package Builder
          </h1>
          <p className="text-gray-400 text-sm sm:text-base" data-testid="text-page-subtitle">
            Build your podcast package below and submit for a personalized quote.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Left: Controls */}
          <div className="lg:col-span-3 space-y-6">

            {/* ── Step 1: The Basics ── */}
            <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6" data-testid="section-basics">
              <h3 className="text-xs font-semibold tracking-[0.2em] text-gray-400 uppercase mb-5">Step 1: The Basics</h3>

              {/* Studio Time */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-1">
                  <h4 className="text-base font-semibold text-emerald-400">Studio Time (Hours)</h4>
                  {studioHours >= 2 && (
                    <span className="px-2.5 py-1 bg-emerald-600/20 border border-emerald-500/30 text-emerald-400 text-xs font-bold rounded-full" data-testid="badge-bulk-discount">
                      Bulk Discount Applied!
                    </span>
                  )}
                </div>
                <p className="text-xs text-gray-500 mb-2">1st hr $195 · 2nd hr $175 · 3rd hr+ $150 each</p>
                <p className="text-xs text-gray-400 mb-4">
                  Includes 4K multi-cam setup, audio engineer, raw files, and Virtual Guest integration.
                </p>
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
                {sessionSavings > 0 && (
                  <p className="text-xs text-emerald-400 mt-3" data-testid="text-session-savings">
                    You're saving ${sessionSavings} with bulk pricing!
                  </p>
                )}
              </div>

              {/* Number of Episodes */}
              <div className="pt-5 border-t border-zinc-800">
                <h4 className="text-base font-semibold text-emerald-400 mb-1">Number of Episodes Recorded</h4>
                <p className="text-xs text-gray-500 mb-4">This determines how many episodes post-production services apply to.</p>
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => setEpisodeCount((c) => Math.max(1, c - 1))}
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
                  <span className="text-gray-400 ml-2 text-sm">episode{episodeCount > 1 ? "s" : ""}</span>
                </div>
              </div>
            </div>

            {/* ── Step 2: Post-Production ── */}
            <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6" data-testid="section-post-production">
              <h3 className="text-xs font-semibold tracking-[0.2em] text-gray-400 uppercase mb-1">Step 2: Post-Production</h3>
              <p className="text-xs text-gray-500 mb-5">These services apply to each episode recorded above (x{episodeCount}).</p>

              <div className="space-y-3">
                {/* Full Podcast Edit */}
                <div
                  className={`p-3 rounded-lg transition-colors border ${
                    fullEdit ? "bg-emerald-500/10 border-emerald-500/30" : "bg-zinc-800/50 border-zinc-700/50 hover:border-zinc-600"
                  }`}
                  data-testid="addon-fullEdit"
                >
                  <label className="flex items-center justify-between cursor-pointer">
                    <div className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        checked={fullEdit}
                        onChange={() => setFullEdit(!fullEdit)}
                        className="w-4 h-4 rounded border-zinc-600 text-emerald-500 focus:ring-emerald-500 bg-zinc-700 accent-emerald-500"
                        data-testid="checkbox-fullEdit"
                      />
                      <span className="text-white text-sm font-medium">Full Podcast Edit</span>
                    </div>
                    <span className="text-sm text-gray-400">$50/episode</span>
                  </label>
                  {fullEdit && episodeCount > 0 && (
                    <p className="text-xs text-emerald-400 mt-2 ml-7" data-testid="text-edit-subtotal">
                      {episodeCount} episode{episodeCount > 1 ? "s" : ""} x $50 = ${editCost}
                    </p>
                  )}
                </div>

                {/* Cinematic Trailer */}
                <div
                  className={`p-3 rounded-lg transition-colors border ${
                    cinematicTrailer ? "bg-emerald-500/10 border-emerald-500/30" : "bg-zinc-800/50 border-zinc-700/50 hover:border-zinc-600"
                  }`}
                  data-testid="addon-cinematicTrailer"
                >
                  <label className="flex items-center justify-between cursor-pointer">
                    <div className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        checked={cinematicTrailer}
                        onChange={() => setCinematicTrailer(!cinematicTrailer)}
                        className="w-4 h-4 rounded border-zinc-600 text-emerald-500 focus:ring-emerald-500 bg-zinc-700 accent-emerald-500"
                        data-testid="checkbox-cinematicTrailer"
                      />
                      <span className="text-white text-sm font-medium">Cinematic Trailer</span>
                    </div>
                    <span className="text-sm text-gray-400">$35/episode</span>
                  </label>
                  <p className="text-xs text-gray-400 mt-2 ml-7">
                    A high-energy 30-60 second highlight reel edited to music.
                  </p>
                  {cinematicTrailer && episodeCount > 0 && (
                    <p className="text-xs text-emerald-400 mt-1 ml-7" data-testid="text-trailer-subtotal">
                      {episodeCount} episode{episodeCount > 1 ? "s" : ""} x $35 = ${trailerCost}
                    </p>
                  )}
                </div>

                {/* Upload & Distribution */}
                <div
                  className={`p-3 rounded-lg transition-colors border ${
                    uploadDistribution ? "bg-emerald-500/10 border-emerald-500/30" : "bg-zinc-800/50 border-zinc-700/50 hover:border-zinc-600"
                  }`}
                  data-testid="addon-uploadDistribution"
                >
                  <label className="flex items-center justify-between cursor-pointer">
                    <div className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        checked={uploadDistribution}
                        onChange={() => setUploadDistribution(!uploadDistribution)}
                        className="w-4 h-4 rounded border-zinc-600 text-emerald-500 focus:ring-emerald-500 bg-zinc-700 accent-emerald-500"
                        data-testid="checkbox-uploadDistribution"
                      />
                      <span className="text-white text-sm font-medium">Upload & Distribution</span>
                    </div>
                    <span className="text-sm text-gray-400">$20/episode</span>
                  </label>
                  <p className="text-xs text-gray-400 mt-2 ml-7">
                    Upload to YouTube, Spotify Video, and all audio platforms.
                  </p>
                  {uploadDistribution && episodeCount > 0 && (
                    <p className="text-xs text-emerald-400 mt-1 ml-7" data-testid="text-upload-subtotal">
                      {episodeCount} episode{episodeCount > 1 ? "s" : ""} x $20 = ${uploadCost}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* ── Step 3: Studio Add-ons & Clips ── */}
            <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6" data-testid="section-addons-clips">
              <h3 className="text-xs font-semibold tracking-[0.2em] text-gray-400 uppercase mb-5">Step 3: Studio Add-ons & Clips</h3>

              {/* Teleprompter Setup */}
              <div
                className={`p-3 rounded-lg transition-colors border mb-5 ${
                  teleprompter ? "bg-emerald-500/10 border-emerald-500/30" : "bg-zinc-800/50 border-zinc-700/50 hover:border-zinc-600"
                }`}
                data-testid="addon-teleprompter"
              >
                <label className="flex items-center justify-between cursor-pointer">
                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      checked={teleprompter}
                      onChange={() => setTeleprompter(!teleprompter)}
                      className="w-4 h-4 rounded border-zinc-600 text-emerald-500 focus:ring-emerald-500 bg-zinc-700 accent-emerald-500"
                      data-testid="checkbox-teleprompter"
                    />
                    <span className="text-white text-sm font-medium">Teleprompter Setup</span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        setShowTeleprompterInfo(!showTeleprompterInfo);
                      }}
                      className="inline-flex items-center gap-1 text-emerald-500 text-xs hover:text-emerald-400"
                      data-testid="button-teleprompter-info"
                    >
                      <QuestionIcon />
                    </button>
                  </div>
                  <span className="text-sm text-gray-400">$25 flat</span>
                </label>
                {showTeleprompterInfo && (
                  <div className="mt-3 ml-7 p-3 bg-white/5 border border-white/10 rounded-lg" data-testid="teleprompter-info-panel">
                    <p className="text-xs text-gray-300">
                      A professional-grade teleprompter is set up directly in front of the camera so you can read your script while maintaining natural eye contact with the lens.
                    </p>
                  </div>
                )}
                {teleprompter && (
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

              {/* Short-Form Clips */}
              <div className="pt-5 border-t border-zinc-800">
                <div className="flex items-center justify-between mb-1">
                  <h4 className="text-base font-semibold text-emerald-400">Short-Form Clips</h4>
                  {clipCount >= 3 && (
                    <span className="px-2.5 py-1 bg-emerald-600/20 border border-emerald-500/30 text-emerald-400 text-xs font-bold rounded-full" data-testid="badge-clips-discount">
                      Bulk Discount Applied!
                    </span>
                  )}
                </div>
                <p className="text-xs text-gray-500 mb-4">
                  1-2 clips: $15 each · 3+ clips: $12 each (discount applies to all)
                </p>
                <div className="flex items-center gap-4 mb-4">
                  <button
                    onClick={() => setClipCount((c) => Math.max(0, c - 1))}
                    className="w-10 h-10 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-white text-xl font-bold flex items-center justify-center transition-colors"
                    data-testid="button-clips-minus"
                  >
                    −
                  </button>
                  <span className="text-3xl font-bold w-12 text-center" data-testid="text-clips-value">{clipCount}</span>
                  <button
                    onClick={() => setClipCount((c) => Math.min(20, c + 1))}
                    className="w-10 h-10 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-white text-xl font-bold flex items-center justify-center transition-colors"
                    data-testid="button-clips-plus"
                  >
                    +
                  </button>
                  <span className="text-gray-400 ml-2" data-testid="text-clips-cost">
                    {clipCount > 0 ? `$${clipsCost}` : "—"}
                  </span>
                </div>
                {clipsSavings > 0 && (
                  <p className="text-xs text-emerald-400 mb-4" data-testid="text-clips-savings">
                    You're saving ${clipsSavings} with bulk pricing!
                  </p>
                )}

                {/* Visual clip examples (no prices, no tier names) */}
                <div className="border-t border-zinc-800 pt-4 mt-2">
                  <p className="text-xs text-gray-500 mb-3">
                    Here's a look at the different clip editing styles we offer. Tap any clip to preview.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
                        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-3">
                          <p className="text-xs text-gray-300">{clip.description}</p>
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
              </div>
            </div>
          </div>

          {/* Right: Sticky Order Summary */}
          <div className="lg:col-span-2">
            <div className="sticky top-8 bg-zinc-900 border border-zinc-800 rounded-xl p-6 space-y-4" data-testid="section-summary">
              <h3 className="text-lg font-semibold text-white">Order Summary</h3>
              <div className="space-y-3 text-sm">
                {/* Session */}
                <div className="flex justify-between text-gray-300">
                  <span>Studio Time ({studioHours} hr{studioHours > 1 ? "s" : ""})</span>
                  <span className="text-white font-medium" data-testid="text-summary-session">${sessionCost}</span>
                </div>
                {sessionSavings > 0 && (
                  <div className="flex justify-between text-emerald-400 text-xs">
                    <span>Bulk discount</span>
                    <span data-testid="text-summary-session-savings">-${sessionSavings} saved</span>
                  </div>
                )}

                {/* Post-Production items */}
                {fullEdit && (
                  <div className="flex justify-between text-gray-300">
                    <span>Full Podcast Edit (x{episodeCount})</span>
                    <span className="text-white font-medium" data-testid="text-summary-edit">${editCost}</span>
                  </div>
                )}
                {cinematicTrailer && (
                  <div className="flex justify-between text-gray-300">
                    <span>Cinematic Trailer (x{episodeCount})</span>
                    <span className="text-white font-medium" data-testid="text-summary-trailer">${trailerCost}</span>
                  </div>
                )}
                {uploadDistribution && (
                  <div className="flex justify-between text-gray-300">
                    <span>Upload & Distribution (x{episodeCount})</span>
                    <span className="text-white font-medium" data-testid="text-summary-upload">${uploadCost}</span>
                  </div>
                )}

                {/* Teleprompter */}
                {teleprompter && (
                  <div className="flex justify-between text-gray-300">
                    <span>Teleprompter Setup</span>
                    <span className="text-white font-medium">$25</span>
                  </div>
                )}

                {/* Clips */}
                {clipCount > 0 && (
                  <>
                    <div className="flex justify-between text-gray-300">
                      <span>Short-Form Clips ({clipCount}x ${clipsPerUnit})</span>
                      <span className="text-white font-medium" data-testid="text-summary-clips">${clipsCost}</span>
                    </div>
                    {clipsSavings > 0 && (
                      <div className="flex justify-between text-emerald-400 text-xs">
                        <span>Bulk discount (3+ clips)</span>
                        <span data-testid="text-summary-clips-savings">-${clipsSavings} saved</span>
                      </div>
                    )}
                  </>
                )}
              </div>

              {/* Total */}
              <div className="pt-4 border-t border-zinc-700">
                <div className="flex justify-between items-baseline">
                  <span className="text-gray-400 text-sm">Estimated Total</span>
                  <span className="text-3xl font-bold text-emerald-400" data-testid="text-summary-total">${totalPrice}</span>
                </div>
                {(sessionSavings > 0 || clipsSavings > 0) && (
                  <p className="text-xs text-emerald-400 mt-2 text-right" data-testid="text-total-savings">
                    Total savings: ${sessionSavings + clipsSavings}
                  </p>
                )}
              </div>

              {/* Included note */}
              <div className="pt-3 border-t border-zinc-800">
                <p className="text-xs text-gray-500">
                  All sessions include 4K multi-cam, audio engineer, raw files, and Virtual Guest integration.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom: Submit Form (full width) */}
        <div className="max-w-3xl mx-auto mt-10">
          <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6" data-testid="section-form">
            <h3 className="text-lg font-semibold text-emerald-400 mb-4">Submit Your Quote</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-1">Phone</label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="(555) 123-4567"
                  className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-emerald-500 transition-colors"
                  data-testid="input-phone"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-1">Project Notes</label>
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
                {submitting ? "Sending..." : `Submit Custom Quote — $${totalPrice}`}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
