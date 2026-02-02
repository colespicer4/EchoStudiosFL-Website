import { useEffect } from "react";
import { motion } from "framer-motion";
import { Calendar, Clock, ArrowLeft, Check } from "lucide-react";
import { Link } from "wouter";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import SEOHead from "@/components/seo-head";

export default function BlogDesignRenovations() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-emerald-600/30">
      <SEOHead 
        title="The Truth About Design, Renovations, and Greenwashing in South Florida | Echo Studios"
        description="Discover renovation reality in Boca Raton. Learn about greenwashing myths, where to splurge vs save, and Florida outdoor furniture truth."
        canonicalPath="/blog/design-renovations-greenwashing-south-florida"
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
                  Design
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
                The Truth About Design, Renovations, and Greenwashing in South Florida
              </h1>

              <div className="aspect-video rounded-2xl overflow-hidden mb-12 border border-white/10">
                <img 
                  src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1200&h=675&fit=crop"
                  alt="Modern home renovation interior design"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="prose prose-lg prose-invert max-w-none">
                <p className="text-xl text-gray-300 leading-relaxed mb-8">
                  Are you a homeowner in Boca Raton caught between style and rising costs? Hosts John Ryan and Wendy Lynn Davis tear down the myths of cookie-cutter design and greenwashing.
                </p>

                <h2 className="text-2xl md:text-3xl font-bold text-white mt-12 mb-6">
                  Watch the Full Episode
                </h2>

                <div className="aspect-video rounded-2xl overflow-hidden mb-12 border border-white/10">
                  <iframe 
                    width="100%" 
                    height="100%" 
                    src="https://www.youtube.com/embed/OrDzlKBNmpk" 
                    title="Design Drink and Dish - Renovations"
                    frameBorder="0" 
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                    allowFullScreen
                    className="w-full h-full"
                  ></iframe>
                </div>

                <h2 className="text-2xl md:text-3xl font-bold text-white mt-12 mb-6">
                  Key Takeaways
                </h2>

                <div className="bg-white/5 border border-white/10 rounded-xl p-6 mb-8">
                  <ul className="space-y-4">
                    <li className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-emerald-500 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-300"><strong className="text-white">The Mark of a Great Designer:</strong> Adapting to the client, not repeating a look.</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-emerald-500 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-300"><strong className="text-white">Renovation Reality:</strong> Quotes are guesses until the walls are open.</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-emerald-500 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-300"><strong className="text-white">The Price of Being Green:</strong> "Eco-friendly" often means performance issues.</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-emerald-500 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-300"><strong className="text-white">The Splurge and Save Map:</strong> Splurge on kitchens and primary baths. Save on guest rooms.</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-emerald-500 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-300"><strong className="text-white">Florida Outdoor Reality:</strong> High-end outdoor furniture rots fast in FL.</span>
                    </li>
                  </ul>
                </div>

                <div className="bg-gradient-to-r from-emerald-600/20 to-emerald-600/5 border-2 border-emerald-500/50 rounded-xl p-6 my-12">
                  <h3 className="text-lg font-bold text-emerald-400 mb-4">
                    Meta Ad Strategy
                  </h3>
                  <ul className="space-y-3 text-gray-300">
                    <li><strong className="text-white">Ad Hook:</strong> Thinking of renovating? Stop before you hire a contractor.</li>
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
