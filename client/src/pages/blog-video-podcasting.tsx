import { useEffect } from "react";
import { motion } from "framer-motion";
import { Calendar, Clock, ArrowLeft } from "lucide-react";
import { Link } from "wouter";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import SEOHead from "@/components/seo-head";

export default function BlogVideoPodcasting() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-emerald-600/30">
      <SEOHead 
        title="Video Podcasting 101: Growth Hacks for 2026 | Echo Studios"
        description="Master video podcasting with pro tips on lighting, gear, and strategy. Visit Echo Studios in Boca Raton for the best video production in South Florida."
        canonicalPath="/blog/video-podcasting-tips-south-florida"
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
                  Video Production
                </span>
                <span className="flex items-center gap-1 text-gray-500 text-sm">
                  <Calendar className="w-3 h-3" />
                  Feb 2, 2026
                </span>
                <span className="flex items-center gap-1 text-gray-500 text-sm">
                  <Clock className="w-3 h-3" />
                  8 min read
                </span>
              </div>

              <h1 className="text-3xl md:text-5xl font-display font-bold text-white mb-8 leading-tight">
                Stop Being Heard and Start Being Seen: The Ultimate Guide to Video Podcasting
              </h1>

              <div className="aspect-video rounded-2xl overflow-hidden mb-12 border border-white/10">
                <img 
                  src="/blog-video-podcasting-1.png" 
                  alt="Echo Studios podcast recording space with premium seating and professional microphones"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="prose prose-lg prose-invert max-w-none">
                <p className="text-xl text-gray-300 leading-relaxed mb-8">
                  Audio used to be the king of the podcasting hill. Today, if you aren't filming your sessions, you are leaving 70% of your potential reach on the table. Platforms like YouTube and Spotify have transformed the medium into a visual experience.
                </p>

                <p className="text-gray-400 leading-relaxed mb-8">
                  At Echo Studios, located in the heart of Boca Raton, we see it every day: creators from Miami to West Palm Beach are pivoting to video to capture the "scroll-stopping" attention of their audience. If you want to scale, you need to go visual.
                </p>

                <h2 className="text-2xl md:text-3xl font-bold text-white mt-12 mb-6">
                  Why Your Podcast Needs a Visual Identity
                </h2>
                
                <p className="text-gray-400 leading-relaxed mb-8">
                  Humans are hardwired for visual connection. Seeing a host's facial expressions or a guest's body language builds trust faster than audio alone. Plus, video allows you to "atomize" your content. One 60-minute recording at our South Florida facility can be chopped into 15 high-performing TikToks, Reels, and YouTube Shorts.
                </p>

                <h2 className="text-2xl md:text-3xl font-bold text-white mt-12 mb-6">
                  The Technical Pillars: Lighting and Frame Rates
                </h2>
                
                <p className="text-gray-400 leading-relaxed mb-6">
                  To look professional, you have to move beyond a webcam.
                </p>

                <div className="bg-white/5 border border-white/10 rounded-xl p-6 mb-8">
                  <h3 className="text-lg font-bold text-emerald-400 mb-4">Frame Rate Matters</h3>
                  <p className="text-gray-400 leading-relaxed">
                    For that cinematic "talk show" look, set your cameras to 24fps. If you want a crisp, hyper-realistic "broadcast" feel, go with 60fps.
                  </p>
                </div>

                <div className="bg-white/5 border border-white/10 rounded-xl p-6 mb-8">
                  <h3 className="text-lg font-bold text-emerald-400 mb-4">The Three-Point Lighting Setup</h3>
                  <p className="text-gray-400 leading-relaxed">
                    Don't rely on overhead office lights. You need a <strong className="text-white">Key Light</strong> (your main source), a <strong className="text-white">Fill Light</strong> (to soft-fill shadows), and a <strong className="text-white">Backlight</strong> (to separate you from the background).
                  </p>
                </div>

                <h2 className="text-2xl md:text-3xl font-bold text-white mt-12 mb-6">
                  Invest in the Right Glass and Gear
                </h2>
                
                <p className="text-gray-400 leading-relaxed mb-6">
                  Don't let gear GAS (Gear Acquisition Syndrome) paralyze you, but don't settle for cheap equipment either.
                </p>

                <ul className="space-y-4 mb-8">
                  <li className="flex items-start gap-3">
                    <span className="text-emerald-500 mt-1">•</span>
                    <span className="text-gray-400"><strong className="text-white">Cameras:</strong> We recommend the Sony A7S III or the Blackmagic Pocket Cinema Camera for that rich color science.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-emerald-500 mt-1">•</span>
                    <span className="text-gray-400"><strong className="text-white">Microphones:</strong> Even in a video podcast, audio is 50% of the experience. The Shure SM7B remains the industry standard for a reason: it looks iconic on camera and handles plosives like a pro.</span>
                  </li>
                </ul>

                <div className="bg-gradient-to-r from-emerald-600/20 to-emerald-600/5 border border-emerald-500/30 rounded-xl p-6 my-12">
                  <h3 className="text-lg font-bold text-emerald-400 mb-4 flex items-center gap-2">
                    💡 THE PRO TIP: The "Eye-Line" Rule
                  </h3>
                  <p className="text-gray-300 leading-relaxed">
                    When setting up your multi-cam shoot, ensure your "Camera A" (the one you look at most) is at eye level. If the camera is too low, you look intimidating; too high, and you look diminished. Aim for a slight "depth of field" by keeping at least 5 feet between you and the back wall. Use a 35mm or 50mm prime lens with a wide aperture (like f/1.8) to get that blurred background (bokeh) that screams high production value.
                  </p>
                </div>

                <div className="aspect-video rounded-2xl overflow-hidden my-12 border border-white/10">
                  <img 
                    src="/blog-video-podcasting-2.png" 
                    alt="Professional podcast studio setup with cinema-quality lighting and equipment"
                    className="w-full h-full object-cover"
                  />
                </div>

                <h2 className="text-2xl md:text-3xl font-bold text-white mt-12 mb-6">
                  Post-Production: Where the Magic Happens
                </h2>
                
                <p className="text-gray-400 leading-relaxed mb-8">
                  Recording is only half the battle. To truly compete with the top 1% of creators, your editing needs to be tight.
                </p>

                <p className="text-gray-400 leading-relaxed mb-8">
                  Use DaVinci Resolve for superior color grading. If you are doing "Remote" interviews, skip Zoom. Use a tool like Riverside.fm to record locally on both ends, then bring those high-quality files to a pro studio for the final mix.
                </p>

                <h2 className="text-2xl md:text-3xl font-bold text-white mt-12 mb-6">
                  Level Up at Echo Studios
                </h2>
                
                <p className="text-gray-400 leading-relaxed mb-8">
                  Creating world-class video content is difficult to do alone. Between managing lighting ratios and monitoring audio levels, it is easy to lose focus on your guest.
                </p>

                <p className="text-gray-400 leading-relaxed mb-8">
                  That is where we come in. <strong className="text-white">Echo Studios in Boca Raton</strong> provides the premier "plug-and-play" experience for South Florida creators. Whether you need a one-time recording or want to join our Echo Studios Retainer program for consistent, high-octane content creation, we have the gear and the expertise to make you look like a pro.
                </p>

                <div className="bg-gradient-to-r from-emerald-600 to-emerald-700 rounded-2xl p-8 text-center my-12">
                  <h3 className="text-2xl font-bold text-white mb-4">
                    Ready to see the best studio in South Florida?
                  </h3>
                  <Link 
                    href="/#calculator" 
                    className="inline-block bg-white text-emerald-700 font-bold px-8 py-3 rounded-full hover:bg-gray-100 transition-colors"
                  >
                    Book a Session at Echo Studios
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
