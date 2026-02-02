import { useEffect } from "react";
import { motion } from "framer-motion";
import { Calendar, Clock, ArrowLeft, Check } from "lucide-react";
import { Link } from "wouter";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import SEOHead from "@/components/seo-head";

export default function BlogDrJoshHelman() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-emerald-600/30">
      <SEOHead 
        title="How Echo Studios Turns Podcasts into Viral Clips: Dr. Josh Helman | Echo Studios"
        description="Learn how Echo Studios transforms podcasts into viral short-form content. Dr. Josh Helman discusses Alzheimer's prevention on the Molding You Podcast."
        canonicalPath="/blog/podcast-clips-boca-raton-alzheimers"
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
                  Health & Wellness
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
                How Echo Studios Turns Podcasts into Viral Clips in Boca Raton: Dr. Josh Helman
              </h1>

              <div className="aspect-video rounded-2xl overflow-hidden mb-12 border border-white/10">
                <img 
                  src="https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=1200&h=675&fit=crop"
                  alt="Medical professional in modern healthcare setting"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="prose prose-lg prose-invert max-w-none">
                <p className="text-xl text-gray-300 leading-relaxed mb-8">
                  If you are a business owner, physician, or expert in Boca Raton or South Florida, long-form podcasting alone is no longer enough. Real growth happens when your podcast is transformed into scroll-stopping, high-impact short-form content that dominates Instagram Reels, Facebook, LinkedIn, and Meta ads.
                </p>

                <p className="text-gray-400 leading-relaxed mb-8">
                  That is exactly what we do at Echo Studios, Boca Raton's premier done-for-you content and podcast studio.
                </p>

                <p className="text-gray-400 leading-relaxed mb-8">
                  In this episode of the Molding You Podcast, host Jonathan Dickler sits down with Dr. Josh Helman, MD, a double board-certified physician, to discuss why the medical world is missing the mark on Alzheimer's prevention.
                </p>

                <h2 className="text-2xl md:text-3xl font-bold text-white mt-12 mb-6">
                  Watch the Full Episode
                </h2>

                <div className="aspect-video rounded-2xl overflow-hidden mb-12 border border-white/10">
                  <iframe 
                    width="100%" 
                    height="100%" 
                    src="https://www.youtube.com/embed/Op7Er8P8YXk" 
                    title="Dr. Josh Helman - Molding You Podcast"
                    frameBorder="0" 
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                    allowFullScreen
                    className="w-full h-full"
                  ></iframe>
                </div>

                <h2 className="text-2xl md:text-3xl font-bold text-white mt-12 mb-6">
                  Key Takeaways: Clip-Worthy Moments
                </h2>

                <div className="bg-white/5 border border-white/10 rounded-xl p-6 mb-8">
                  <ul className="space-y-4">
                    <li className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-emerald-500 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-300"><strong className="text-white">There Is Hope for Alzheimer's:</strong> Research shows lifestyle interventions can create measurable improvement.</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-emerald-500 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-300"><strong className="text-white">An Outdated Mindset:</strong> Chronological age does not define health potential.</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-emerald-500 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-300"><strong className="text-white">A Multi-Cause Disease:</strong> Alzheimer's can have between 30 and 200 root causes.</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-emerald-500 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-300"><strong className="text-white">The Mold Connection:</strong> Mold exposure is often overlooked but critical.</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-emerald-500 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-300"><strong className="text-white">Sleep and Exercise Matter:</strong> Deep non-REM sleep is critical for brain health.</span>
                    </li>
                  </ul>
                </div>

                <div className="bg-gradient-to-r from-emerald-600/20 to-emerald-600/5 border-2 border-emerald-500/50 rounded-xl p-6 my-12">
                  <h3 className="text-lg font-bold text-emerald-400 mb-4">
                    Meta Ad Strategy for Boca Raton
                  </h3>
                  <ul className="space-y-3 text-gray-300">
                    <li><strong className="text-white">Ad Hook:</strong> What your doctor won't tell you about Alzheimer's.</li>
                    <li><strong className="text-white">Creative:</strong> 30 to 60 second short-form video clip.</li>
                    <li><strong className="text-white">CTA:</strong> Download Dr. Helman's free Alzheimer's prevention guide.</li>
                  </ul>
                </div>

                <div className="bg-gradient-to-r from-emerald-600 to-emerald-700 rounded-2xl p-8 text-center my-12">
                  <h3 className="text-xl font-bold text-white mb-4">
                    About Echo Studios
                  </h3>
                  <p className="text-white/90 mb-6">
                    Echo Studios is Boca Raton's premier podcasting and content studio, specializing in done-for-you content for busy business owners.
                  </p>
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
