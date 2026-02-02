import { useEffect } from "react";
import { motion } from "framer-motion";
import { Calendar, Clock, ArrowLeft, Check } from "lucide-react";
import { Link } from "wouter";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import SEOHead from "@/components/seo-head";

export default function BlogKevinSobel() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-emerald-600/30">
      <SEOHead 
        title="From Intern to Legal Leader: Kevin Sobel's Blueprint | Echo Studios"
        description="Learn Kevin Sobel's journey from intern to legal leader. Discover why podcast clips matter for attorneys in Boca Raton."
        canonicalPath="/blog/legal-leader-kevin-sobel-podcast"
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
                From Intern to Legal Leader: Kevin Sobel's Blueprint & Why Podcast Clips Matter
              </h1>

              <div className="aspect-video rounded-2xl overflow-hidden mb-12 border border-white/10">
                <img 
                  src="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=1200&h=675&fit=crop"
                  alt="Professional lawyer in modern office"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="prose prose-lg prose-invert max-w-none">
                <p className="text-xl text-gray-300 leading-relaxed mb-8">
                  For entrepreneurs and attorneys in Boca Raton, the path to building a high-impact business is rarely linear. This episode of the Molding You Podcast delivers a raw look at what it takes to grow from an intern to a legal leader.
                </p>

                <p className="text-gray-400 leading-relaxed mb-8">
                  Host Jonathan Dickler sits down with attorney Kevin Sobel of Kanner and Pintaluga, P.A.
                </p>

                <h2 className="text-2xl md:text-3xl font-bold text-white mt-12 mb-6">
                  Watch the Full Episode
                </h2>

                <div className="aspect-video rounded-2xl overflow-hidden mb-12 border border-white/10">
                  <iframe 
                    width="100%" 
                    height="100%" 
                    src="https://www.youtube.com/embed/AfBIZWFAxQY" 
                    title="Kevin Sobel - Molding You Podcast"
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
                      <span className="text-gray-300"><strong className="text-white">The 100 Resume Grind:</strong> Kevin sent 100 resumes and got one response. Persistence wins.</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-emerald-500 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-300"><strong className="text-white">Standing Out Through Relatability:</strong> Personal details matter more than grades.</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-emerald-500 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-300"><strong className="text-white">The "Why Not" Mindset:</strong> Every business should be active on social media.</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-emerald-500 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-300"><strong className="text-white">Social Media Is the New Billboard:</strong> Platforms like Instagram outperform traditional ads.</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-emerald-500 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-300"><strong className="text-white">The Insurance Company Is the Bad Guy:</strong> They often force litigation by failing to pay fairly.</span>
                    </li>
                  </ul>
                </div>

                <div className="bg-gradient-to-r from-emerald-600/20 to-emerald-600/5 border-2 border-emerald-500/50 rounded-xl p-6 my-12">
                  <h3 className="text-lg font-bold text-emerald-400 mb-4">
                    Meta Ad Strategy for Law Firms
                  </h3>
                  <ul className="space-y-3 text-gray-300">
                    <li><strong className="text-white">Ad Concept:</strong> Did a small claim turn into a big headache?</li>
                    <li><strong className="text-white">CTA:</strong> Free claim review.</li>
                  </ul>
                </div>

                <div className="bg-gradient-to-r from-emerald-600 to-emerald-700 rounded-2xl p-8 text-center my-12">
                  <h3 className="text-xl font-bold text-white mb-4">
                    Why Professionals Choose Echo Studios
                  </h3>
                  <p className="text-white/90 mb-6">
                    We create a full month of high-performing content from one session.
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
