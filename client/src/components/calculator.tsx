import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Check, Mic, Plus, Minus, X, Calendar, HardDrive, Loader2 } from "lucide-react";
import { useLocation } from "wouter";

import pricingClip1 from "@assets/pricing-clip-1_1769737100496.mp4";

declare global {
  interface Window {
    gtag_report_conversion?: (url: string) => boolean;
    report_booking?: (url: string) => boolean;
    report_call?: (url: string) => boolean;
  }
}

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

export default function Calculator() {
  const [, navigate] = useLocation();
  const [showTrailerModal, setShowTrailerModal] = useState(false);
  const [showTrailerInfo, setShowTrailerInfo] = useState(false);
  const [showVirtualGuestInfo, setShowVirtualGuestInfo] = useState(false);

  const [studioHours, setStudioHours] = useState(1);
  const [episodeCount, setEpisodeCount] = useState(0);

  const [audioSync, setAudioSync] = useState(false);
  const [virtualGuest, setVirtualGuest] = useState(false);
  const [cinematicTrailer, setCinematicTrailer] = useState(false);
  const [teleprompter, setTeleprompter] = useState(false);

  const calculateSessionCost = (hours: number): number => {
    if (hours === 1) return 195;
    if (hours === 2) return 370;
    return 370 + ((hours - 2) * 150);
  };

  const calculateEditingCost = (episodes: number): number => {
    return episodes * 50;
  };

  const sessionCost = studioHours > 0 ? calculateSessionCost(studioHours) : 0;
  const editingCost = calculateEditingCost(episodeCount);
  const addOnsCost =
    (audioSync ? 25 : 0) +
    (virtualGuest ? 25 : 0) +
    (cinematicTrailer ? 35 : 0) +
    (teleprompter ? 25 : 0);
  const totalPrice = sessionCost + editingCost + addOnsCost;

  const handleBookPackage = () => {
    const addOns: string[] = ['raw-files'];
    if (audioSync) addOns.push('audio-sync');
    if (virtualGuest) addOns.push('virtual-guest');
    if (cinematicTrailer) addOns.push('cinematic-trailer');
    if (teleprompter) addOns.push('teleprompter');

    const packageData = {
      studioHours,
      episodeCount,
      addOns,
      sessionCost,
      editingCost,
      addOnsCost,
      totalPrice,
      audioSync,
      virtualGuest,
      cinematicTrailer,
      teleprompter,
    };

    navigate(`/book?data=${encodeURIComponent(JSON.stringify(packageData))}`);
  };

  return (
    <div className="space-y-8 relative">
      <div className="text-center mb-8">
        <h3 className="text-xs font-display font-semibold tracking-[0.3em] text-emerald-500 uppercase mb-4" data-testid="text-section-label">
          PODCAST PACKAGE BUILDER
        </h3>
        <p className="text-gray-400 text-sm max-w-xl mx-auto">
          Build your custom session below. Your total updates in real time.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">
        {/* LEFT SIDE — Controls */}
        <div className="lg:col-span-3 space-y-8">

          {/* Podcast Sessions (Hours) */}
          <div className="space-y-4">
            <h4 className="text-xs font-display font-semibold tracking-[0.2em] text-gray-400 uppercase flex items-center gap-2">
              <Mic className="w-4 h-4 text-emerald-500" />
              Podcast Sessions (Hours)
            </h4>
            <div className="p-6 border border-white/10 rounded-xl bg-white/[0.02]">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-sm text-gray-400">Progressive Discount Applied</p>
                  <p className="text-xs text-gray-500 mt-1">Hour 1: $195 · Hour 2: $175 · Hour 3+: $150</p>
                </div>
                <div className="flex items-center gap-4">
                  <button
                    data-testid="button-decrease-hours"
                    onClick={() => setStudioHours(Math.max(1, studioHours - 1))}
                    className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white/10 transition-colors"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span data-testid="text-studio-hours" className="text-3xl font-bold text-white w-12 text-center">{studioHours}</span>
                  <button
                    data-testid="button-increase-hours"
                    onClick={() => setStudioHours(studioHours + 1)}
                    className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white/10 transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <div className="flex justify-between items-center pt-4 border-t border-white/10">
                <span className="text-gray-400">Studio Time Subtotal</span>
                <span data-testid="text-session-subtotal" className="text-2xl font-bold text-emerald-500">${sessionCost}</span>
              </div>
            </div>
          </div>

          {/* Post-Production Editing */}
          <div className="space-y-4">
            <h4 className="text-xs font-display font-semibold tracking-[0.2em] text-gray-400 uppercase flex items-center gap-2">
              <HardDrive className="w-4 h-4 text-emerald-500" />
              Post-Production Editing
            </h4>
            <div className={`p-6 border rounded-xl transition-all ${
              episodeCount > 0
                ? "border-emerald-600 bg-emerald-600/10"
                : "border-white/10 bg-white/[0.02]"
            }`}>
              <div className="flex items-center justify-between mb-2">
                <div>
                  <span className="text-white font-medium">Edited Episodes</span>
                  <p className="text-xs text-gray-500 mt-1">$50 per episode</p>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    data-testid="button-decrease-episodes"
                    onClick={() => setEpisodeCount(Math.max(0, episodeCount - 1))}
                    className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white/10 transition-colors"
                  >
                    <Minus className="w-3 h-3" />
                  </button>
                  <span data-testid="text-episode-count" className="text-xl font-bold text-white w-8 text-center">{episodeCount}</span>
                  <button
                    data-testid="button-increase-episodes"
                    onClick={() => setEpisodeCount(episodeCount + 1)}
                    className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white/10 transition-colors"
                  >
                    <Plus className="w-3 h-3" />
                  </button>
                </div>
              </div>
              <p className="text-xs text-gray-500 mt-2">
                *Recording multiple episodes? Select the total number you need edited.
              </p>
              <p className="text-xs text-gray-400 italic mt-2">
                Not sure yet? Leave editing at 0 to book "Studio Only". You can decide on edits after you review your footage.
              </p>
              {episodeCount > 0 && (
                <div className="flex justify-end mt-3 pt-3 border-t border-white/10">
                  <span data-testid="text-editing-subtotal" className="text-emerald-500 font-bold">+${editingCost}</span>
                </div>
              )}
            </div>
          </div>

          {/* Add-Ons */}
          <div className="space-y-4">
            <h4 className="text-xs font-display font-semibold tracking-[0.2em] text-gray-400 uppercase">
              Add-Ons
            </h4>
            <div className="space-y-3">
              {/* Raw Files - Always included */}
              <div className="p-4 border border-emerald-600/30 rounded-xl bg-emerald-600/5 flex items-center justify-between" data-testid="addon-raw-files">
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-emerald-600 flex items-center justify-center">
                    <Check className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <span className="text-white font-medium">Raw Files</span>
                    <p className="text-xs text-gray-400">Delivered as individual files. Requires syncing in post-production.</p>
                  </div>
                </div>
                <span className="text-emerald-500 font-bold uppercase text-sm tracking-wider">Included</span>
              </div>

              {/* Audio Sync */}
              <button
                data-testid="addon-audio-sync"
                onClick={() => setAudioSync(!audioSync)}
                className={`w-full p-4 border rounded-xl flex items-center justify-between transition-all ${
                  audioSync
                    ? "border-emerald-600 bg-emerald-600/10"
                    : "border-white/10 bg-white/[0.02] hover:border-white/20"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                    audioSync ? "bg-emerald-600" : "border border-white/30"
                  }`}>
                    {audioSync && <Check className="w-4 h-4 text-white" />}
                  </div>
                  <div className="text-left">
                    <span className="text-white font-medium">Audio Sync</span>
                    <p className="text-xs text-gray-400">We pair the high-quality microphone audio to your video files.</p>
                  </div>
                </div>
                <span className={audioSync ? "text-emerald-500 font-bold" : "text-gray-400"}>+$25</span>
              </button>

              {/* Virtual Guest */}
              <div className={`p-4 border rounded-xl transition-all ${
                virtualGuest
                  ? "border-emerald-600 bg-emerald-600/10"
                  : "border-white/10 bg-white/[0.02]"
              }`} data-testid="addon-virtual-guest">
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
                      <span className="text-white font-medium">Virtual Guest</span>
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
                <p className="text-xs text-emerald-400 mt-3 ml-9">
                  Includes automated remote connection setup email 24h prior.
                </p>
                <p className="text-xs text-gray-400 mt-1 ml-9">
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

              {/* Cinematic Trailer */}
              <div className={`p-4 border rounded-xl transition-all ${
                cinematicTrailer
                  ? "border-emerald-600 bg-emerald-600/10"
                  : "border-white/10 bg-white/[0.02]"
              }`} data-testid="addon-cinematic-trailer">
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
                      <span className="text-white font-medium">Cinematic Trailer</span>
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

              {/* Teleprompter */}
              <div className={`border rounded-xl transition-all ${
                teleprompter
                  ? "border-emerald-600 bg-emerald-600/10"
                  : "border-white/10 bg-white/[0.02]"
              }`} data-testid="addon-teleprompter">
                <button
                  onClick={() => setTeleprompter(!teleprompter)}
                  className="w-full p-4 flex items-center justify-between"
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
                  <div className="px-4 pb-4">
                    <div className="rounded-lg overflow-hidden border border-white/10">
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
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Raw Files Badge */}
          <div className="flex items-center justify-center gap-2 pt-2">
            <div className="w-5 h-5 rounded-full bg-[#39ff14]/20 flex items-center justify-center">
              <Check className="w-3 h-3 text-[#39ff14]" />
            </div>
            <span className="text-sm font-semibold text-[#39ff14] uppercase tracking-widest">
              Raw File Delivery Included with Every Recording
            </span>
          </div>
        </div>

        {/* RIGHT SIDE — Sticky Order Summary */}
        <div className="lg:col-span-2">
          <div className="lg:sticky lg:top-24 space-y-6">
            <div className="border border-white/10 rounded-xl bg-white/[0.02] overflow-hidden">
              <div className="p-6 border-b border-white/10 bg-white/[0.03]">
                <h4 className="text-lg font-bold text-white">Order Summary</h4>
              </div>
              <div className="p-6 space-y-4">
                {/* Studio Hours */}
                <div className="flex justify-between items-center" data-testid="summary-studio-hours">
                  <div>
                    <span className="text-white text-sm">Studio Time</span>
                    <p className="text-xs text-gray-500">{studioHours} hour{studioHours > 1 ? 's' : ''}</p>
                  </div>
                  <span className="text-white font-semibold">${sessionCost}</span>
                </div>

                {/* Editing */}
                {episodeCount > 0 && (
                  <div className="flex justify-between items-center" data-testid="summary-editing">
                    <div>
                      <span className="text-white text-sm">Edited Episodes</span>
                      <p className="text-xs text-gray-500">{episodeCount} × $50</p>
                    </div>
                    <span className="text-white font-semibold">${editingCost}</span>
                  </div>
                )}

                {/* Add-Ons */}
                <div className="pt-3 border-t border-white/10 space-y-3">
                  <p className="text-xs text-gray-500 uppercase tracking-wider font-semibold">Add-Ons</p>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-400 flex items-center gap-2">
                      <Check className="w-3 h-3 text-emerald-500" /> Raw Files
                    </span>
                    <span className="text-emerald-500 text-xs font-semibold">INCLUDED</span>
                  </div>
                  {audioSync && (
                    <div className="flex justify-between items-center text-sm" data-testid="summary-audio-sync">
                      <span className="text-gray-400 flex items-center gap-2">
                        <Check className="w-3 h-3 text-emerald-500" /> Audio Sync
                      </span>
                      <span className="text-white">$25</span>
                    </div>
                  )}
                  {virtualGuest && (
                    <div className="flex justify-between items-center text-sm" data-testid="summary-virtual-guest">
                      <span className="text-gray-400 flex items-center gap-2">
                        <Check className="w-3 h-3 text-emerald-500" /> Virtual Guest
                      </span>
                      <span className="text-white">$25</span>
                    </div>
                  )}
                  {cinematicTrailer && (
                    <div className="flex justify-between items-center text-sm" data-testid="summary-cinematic-trailer">
                      <span className="text-gray-400 flex items-center gap-2">
                        <Check className="w-3 h-3 text-emerald-500" /> Cinematic Trailer
                      </span>
                      <span className="text-white">$35</span>
                    </div>
                  )}
                  {teleprompter && (
                    <div className="flex justify-between items-center text-sm" data-testid="summary-teleprompter">
                      <span className="text-gray-400 flex items-center gap-2">
                        <Check className="w-3 h-3 text-emerald-500" /> Teleprompter
                      </span>
                      <span className="text-white">$25</span>
                    </div>
                  )}
                </div>

                {/* Total */}
                <div className="pt-4 border-t border-white/10">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400 text-sm uppercase tracking-wider">Estimated Total</span>
                    <span data-testid="text-total-price" className="text-3xl font-bold text-emerald-500">${totalPrice}</span>
                  </div>
                  <p className="text-xs text-gray-500 mt-2">
                    Pay <span className="text-emerald-500 font-semibold">$100 deposit</span> today. Remainder invoiced after recording.
                  </p>
                  <p className="text-xs text-gray-500 mt-1">Must cancel 24hrs in advance or deposit is non-refundable.</p>
                </div>

                {/* CTA */}
                <Button
                  data-testid="button-book-package"
                  onClick={handleBookPackage}
                  size="lg"
                  className="w-full mt-4 px-8 py-6 text-base font-bold tracking-widest uppercase rounded-full bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-500 hover:to-emerald-600 text-white transition-all"
                >
                  <Calendar className="w-5 h-5 mr-2" />
                  Book This Package
                </Button>
              </div>
            </div>

            {/* Distributed To */}
            <div className="border border-white/10 rounded-xl bg-white/[0.02] p-6">
              <p className="text-center text-xs text-gray-500 uppercase tracking-wider font-semibold mb-4">
                Distributed to all major platforms
              </p>
              <div className="flex items-center justify-center gap-6">
                <div className="text-gray-500 hover:text-[#1DB954] transition-colors cursor-pointer" title="Spotify">
                  <SpotifyIcon />
                </div>
                <div className="text-gray-500 hover:text-[#872EC4] transition-colors cursor-pointer" title="Apple Podcasts">
                  <ApplePodcastIcon />
                </div>
                <div className="text-gray-500 hover:text-[#FF0000] transition-colors cursor-pointer" title="YouTube Music">
                  <YouTubeIcon />
                </div>
                <div className="text-gray-500 hover:text-[#00A8E1] transition-colors cursor-pointer" title="Amazon Music">
                  <AmazonMusicIcon />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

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
