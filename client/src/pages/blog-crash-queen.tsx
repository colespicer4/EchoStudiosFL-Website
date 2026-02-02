import { useEffect } from "react";
import { motion } from "framer-motion";
import { Calendar, Clock, ArrowLeft, Check } from "lucide-react";
import { Link } from "wouter";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import SEOHead from "@/components/seo-head";

export default function BlogCrashQueen() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-emerald-600/30">
      <SEOHead 
        title="The Crash Queen's Blueprint: Remote Teams, AI, and Dominating PI Law | Echo Studios"
        description="Jennifer Netska and Marya Ryan break down how to build a fully remote, tech-forward law firm in South Florida."
        canonicalPath="/blog/crash-queen-remote-law-firm-ai"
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
                The Crash Queen's Blueprint: Remote Teams, AI, and Dominating PI Law
              </h1>

              <div className="aspect-video rounded-2xl overflow-hidden mb-12 border border-white/10">
                <img 
                  src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=1200&h=675&fit=crop"
                  alt="Modern remote law office"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="prose prose-lg prose-invert max-w-none">
                <p className="text-xl text-gray-300 leading-relaxed mb-8">
                  Are you an attorney in Boca Raton still tied to an old-school office? In this episode of the Molding You Podcast, hosts Jennifer Netska ("The Crash Queen") and Marya Ryan break down how to build a fully remote, tech-forward firm.
                </p>

                <h2 className="text-2xl md:text-3xl font-bold text-white mt-12 mb-6">
                  Listen to the Episode
                </h2>

                <div className="bg-white/5 border border-white/10 rounded-xl p-6 mb-12 text-center">
                  <p className="text-gray-400 mb-4">Available on Spotify</p>
                  <a 
                    href="https://open.spotify.com/show/3JtHlPZuYb7gug33lJNv3H" 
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
                      <span className="text-gray-300"><strong className="text-white">The Power of Defense Experience:</strong> Understanding insurance tactics is a massive advantage.</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-emerald-500 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-300"><strong className="text-white">The Extra 30 Minutes Rule:</strong> Taking time to vet cases leads to better outcomes.</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-emerald-500 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-300"><strong className="text-white">Social Media Can Hurt Your Case:</strong> Defense teams watch your client's Instagram.</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-emerald-500 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-300"><strong className="text-white">The Fully Remote Model:</strong> Better talent, lower overhead.</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-emerald-500 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-300"><strong className="text-white">Leveraging AI:</strong> Tools like Even Up analyze medical records faster.</span>
                    </li>
                  </ul>
                </div>

                <div className="bg-gradient-to-r from-emerald-600/20 to-emerald-600/5 border-2 border-emerald-500/50 rounded-xl p-6 my-12">
                  <h3 className="text-lg font-bold text-emerald-400 mb-4">
                    Meta Ad Strategy
                  </h3>
                  <ul className="space-y-3 text-gray-300">
                    <li><strong className="text-white">Ad Hook:</strong> Stop paying rent for empty desks. The future of law is remote.</li>
                    <li><strong className="text-white">Targeting:</strong> Attorneys in Miami-Dade and Palm Beach County.</li>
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
