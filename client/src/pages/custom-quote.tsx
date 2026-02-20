import { useState, useMemo } from "react";
import emailjs from "@emailjs/browser";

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

export default function CustomQuote() {
  const [studioHours, setStudioHours] = useState(1);
  const [episodeCount, setEpisodeCount] = useState(0);
  const [addOns, setAddOns] = useState({
    rawFiles: true,
    audioSync: false,
    virtualGuest: false,
    cinematicTrailer: false,
    teleprompter: false,
  });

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
    if (addOns.audioSync) cost += 25;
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
          audioSync: "Audio Sync ($25)",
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
                {[
                  { key: "rawFiles" as const, label: "Raw Files", price: "Included", locked: true },
                  { key: "audioSync" as const, label: "Audio Sync", price: "$25" },
                  { key: "virtualGuest" as const, label: "Virtual Guest", price: "$25" },
                  { key: "cinematicTrailer" as const, label: "Cinematic Trailer", price: "$35" },
                  { key: "teleprompter" as const, label: "Teleprompter", price: "$25" },
                ].map((item) => (
                  <label
                    key={item.key}
                    className={`flex items-center justify-between p-3 rounded-lg cursor-pointer transition-colors ${
                      addOns[item.key] ? "bg-emerald-500/10 border border-emerald-500/30" : "bg-zinc-800/50 border border-zinc-700/50 hover:border-zinc-600"
                    } ${item.locked ? "cursor-default" : ""}`}
                    data-testid={`addon-${item.key}`}
                  >
                    <div className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        checked={addOns[item.key]}
                        onChange={() => toggleAddOn(item.key)}
                        disabled={item.locked}
                        className="w-4 h-4 rounded border-zinc-600 text-emerald-500 focus:ring-emerald-500 bg-zinc-700 accent-emerald-500"
                        data-testid={`checkbox-${item.key}`}
                      />
                      <span className="text-white text-sm font-medium">{item.label}</span>
                    </div>
                    <span className={`text-sm ${item.locked ? "text-emerald-400" : "text-gray-400"}`}>{item.price}</span>
                  </label>
                ))}
              </div>
              {addOns.virtualGuest && (
                <p className="text-xs text-amber-400 mt-3 pl-1" data-testid="text-virtual-guest-note">
                  A coordination email will be sent to your guest 24 hours before the session.
                </p>
              )}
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

              {/* Itemized add-ons breakdown */}
              {(addOns.audioSync || addOns.virtualGuest || addOns.cinematicTrailer || addOns.teleprompter) && (
                <div className="border-t border-zinc-700 pt-3">
                  <p className="text-xs text-gray-500 mb-2">Add-on details:</p>
                  <div className="space-y-1 text-xs text-gray-400">
                    {addOns.rawFiles && <div className="flex justify-between"><span>Raw Files</span><span className="text-emerald-400">Included</span></div>}
                    {addOns.audioSync && <div className="flex justify-between"><span>Audio Sync</span><span>$25</span></div>}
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
    </div>
  );
}
