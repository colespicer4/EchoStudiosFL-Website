import { useEffect } from "react";
import { motion } from "framer-motion";
import { Calendar, Clock, ArrowLeft, Check } from "lucide-react";
import { Link } from "wouter";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import SEOHead from "@/components/seo-head";

export default function BlogWechsler() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-emerald-600/30">
      <SEOHead 
        title="The Trial Lawyer's Blueprint: How to Win Trucking Cases | Echo Studios"
        description="Ryan and Kali Wechsler discuss securing multi-million-dollar results in catastrophic trucking cases for South Florida trial lawyers."
        canonicalPath="/blog/trial-lawyer-trucking-cases-boca-raton"
      />
      <Navbar />
      
      <main className="pt-24 md:pt-32">
        <article className="py-16 md:py-24 bg-background">
          <div className="container mx-auto px-4 max-w-4xl">
            <Link href="/blog" className="inline-flex items-center gap-2 text-emerald-500 hover:text-emerald-400 transition-colors mb-8">
              <ArrowLeft className="w-4 h-4" />
              Back to Blog
            </Link>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-center gap-4 mb-6">
                <span className="px-3 py-1 bg-emerald-600/20 text-emerald-400 text-xs font-semibold rounded-full">
                  Legal
                </span>
                <span className="flex items-center gap-1 text-gray-500 text-sm">
                  <Calendar className="w-3 h-3" />
                  Feb 2, 2026
                </span>
                <span className="flex items-center gap-1 text-gray-500 text-sm">
                  <Clock className="w-3 h-3" />
                  5 min read
                </span>
              </div>

              <h1 className="text-3xl md:text-5xl font-display font-bold text-white mb-8 leading-tight">
                The Trial Lawyer's Blueprint: How to Win Trucking Cases in Boca Raton
              </h1>

              <div className="aspect-video rounded-2xl overflow-hidden mb-12 border border-white/10">
                <img 
                  src="https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=1200&h=675&fit=crop"
                  alt="Highway with trucks - trucking litigation"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="prose prose-lg prose-invert max-w-none">
                <p className="text-xl text-gray-300 leading-relaxed mb-8">
                  For trial lawyers in South Florida, winning requires grit and systems. Hosts sit down with Ryan and Kali Wechsler to discuss securing multi-million-dollar results in catastrophic trucking cases.
                </p>

                <h2 className="text-2xl md:text-3xl font-bold text-white mt-12 mb-6">
                  Listen to the Episode
                </h2>

                <div className="bg-white/5 border border-white/10 rounded-xl p-6 mb-12 text-center">
                  <p className="text-gray-400 mb-4">Available on Spotify</p>
                  <a 
                    href="https://open.spotify.com/episode/0fMpzbKcouQMhJAcj5CsSj" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-block bg-[#1DB954] text-white font-bold px-6 py-3 rounded-full hover:bg-[#1ed760] transition-colors"
                  >
                    Listen on Spotify
                  </a>
                </div>

                <h2 className="text-2xl md:text-3xl font-bold text-white mt-12 mb-6">
                  Key Takeaways
                </h2>

                <div className="bg-white/5 border border-white/10 rounded-xl p-6 mb-8">
                  <ul className="space-y-4">
                    <li className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-emerald-500 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-300"><strong className="text-white">Appeals as Leverage:</strong> The threat of appeal can force settlements.</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-emerald-500 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-300"><strong className="text-white">The Defense Perspective:</strong> Kali's background helps anticipate strategy.</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-emerald-500 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-300"><strong className="text-white">AI Is No Longer Optional:</strong> Use Foundation AI to automate workflows.</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-emerald-500 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-300"><strong className="text-white">The Trucking Case Breakthrough:</strong> Dash cam footage turned a zero-offer case into $7M.</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-emerald-500 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-300"><strong className="text-white">Ego Is the Enemy:</strong> Seek mentorship and stay humble.</span>
                    </li>
                  </ul>
                </div>

                <div className="bg-gradient-to-r from-emerald-600/20 to-emerald-600/5 border-2 border-emerald-500/50 rounded-xl p-6 my-12">
                  <h3 className="text-lg font-bold text-emerald-400 mb-4">
                    Meta Ad Strategy
                  </h3>
                  <ul className="space-y-3 text-gray-300">
                    <li><strong className="text-white">Ad Hook:</strong> Stop wasting time on manual docs. Learn how AI frees up time for high-stakes litigation.</li>
                  </ul>
                </div>

                <div className="bg-gradient-to-r from-emerald-600 to-emerald-700 rounded-2xl p-8 text-center my-12">
                  <h3 className="text-xl font-bold text-white mb-4">
                    Ready to Create Content That Converts?
                  </h3>
                  <Link 
                    href="/#calculator" 
                    className="inline-block bg-white text-emerald-700 font-bold px-8 py-3 rounded-full hover:bg-gray-100 transition-colors"
                  >
                    Book Your Session
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </article>
      </main>

      <Footer />
    </div>
  );
}
