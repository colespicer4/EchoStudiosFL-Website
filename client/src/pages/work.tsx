import { useEffect } from "react";
import { motion } from "framer-motion";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import SEOHead from "@/components/seo-head";

const clientVideos = [
  { id: "CbmkLe1MOuM", title: "Full Episode Production", guest: "Studio Session", type: "video" },
  { id: "lq8-ZHJuF5g", title: "Business & Strategy", guest: "Studio Session", type: "video" },
  { id: "OrDzlKBNmpk", title: "Professional Interview", guest: "Studio Session", type: "video" },
  { id: "hF9izNRxcyk", title: "Viral Social Clip", guest: "Shorts Reel", type: "short" },
  { id: "KVZpvXT9vgk", title: "High Retention Edit", guest: "Shorts Reel", type: "short" },
  { id: "ua_357IUd3U", title: "Content Strategy", guest: "Shorts Reel", type: "short" },
  { id: "sNzDXRGkW3s", title: "Client Highlight", guest: "Shorts Reel", type: "short" },
];

export default function Work() {
  // Force scroll to top on page load
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-emerald-600/30">
      <SEOHead 
        title="Our Work | Podcast & Video Production Portfolio | Echo Studios"
        description="Watch our podcast editing and video production work. Full episodes, viral reels, and short-form content from Boca Raton's premier content studio."
        canonicalPath="/work"
      />
      <Navbar />
      
      <main className="pt-24 md:pt-32">
        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="py-16 md:py-24 bg-background"
          aria-labelledby="work-heading"
        >
          <div className="container mx-auto px-4">
            <h1 id="work-heading" className="text-xs font-display font-semibold tracking-[0.5em] text-emerald-500 uppercase mb-4 text-center">
              OUR PORTFOLIO
            </h1>
            <p className="text-4xl md:text-5xl font-display font-bold text-white text-center mb-4">
              Real Client Productions
            </p>
            <p className="text-gray-400 text-base md:text-lg text-center max-w-2xl mx-auto mb-16">
              Full episodes and viral shorts—all filmed and edited at Echo Studios in Boca Raton, FL.
            </p>

            <div className="mb-20">
              <h2 className="text-sm font-display font-semibold tracking-widest text-gray-500 uppercase mb-8 text-center">
                Full Episodes
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {clientVideos.filter(v => v.type === "video").map((video, index) => (
                  <motion.div 
                    key={video.id}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                  >
                    <div className="aspect-video rounded-xl overflow-hidden border border-white/10 shadow-[0_0_20px_rgba(16,185,129,0.05)] hover:shadow-[0_0_30px_rgba(16,185,129,0.15)] hover:border-emerald-500/30 transition-all duration-300">
                      <iframe
                        src={`https://www.youtube.com/embed/${video.id}`}
                        title={video.title}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        loading="lazy"
                        className="w-full h-full"
                      />
                    </div>
                    <div className="mt-4">
                      <h3 className="text-white font-medium">{video.title}</h3>
                      <p className="text-gray-500 text-sm">{video.guest}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-sm font-display font-semibold tracking-widest text-gray-500 uppercase mb-8 text-center">
                Viral Shorts
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
                {clientVideos.filter(v => v.type === "short").map((video, index) => (
                  <motion.div 
                    key={video.id}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 + index * 0.1, duration: 0.5 }}
                  >
                    <div className="aspect-[9/16] rounded-xl overflow-hidden border border-white/10 shadow-[0_0_20px_rgba(16,185,129,0.05)] hover:shadow-[0_0_30px_rgba(16,185,129,0.15)] hover:border-emerald-500/30 transition-all duration-300">
                      <iframe
                        src={`https://www.youtube.com/embed/${video.id}`}
                        title={video.title}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        loading="lazy"
                        className="w-full h-full"
                      />
                    </div>
                    <div className="mt-3 text-center">
                      <h3 className="text-white font-medium text-sm">{video.title}</h3>
                      <p className="text-gray-500 text-xs">{video.guest}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.section>
      </main>

      <Footer />
    </div>
  );
}
