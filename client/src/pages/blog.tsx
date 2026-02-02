import { useEffect } from "react";
import { motion } from "framer-motion";
import { Calendar, Clock, ArrowRight } from "lucide-react";
import { Link } from "wouter";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import SEOHead from "@/components/seo-head";

const blogPosts = [
  {
    id: 8,
    slug: "/blog/pro-podcast-audio-tips-boca-raton",
    title: "Pro Audio Secrets: Making Your Podcast Sound Like a Record",
    excerpt: "Learn how to achieve studio-quality sound. From acoustic treatment to EQ, discover why your home studio sounds thin and how to fix it.",
    category: "Audio Engineering",
    date: "Feb 2, 2026",
    readTime: "7 min read",
    image: "/blog-audio-tips-1.jpg"
  },
  {
    id: 7,
    slug: "/blog/video-podcasting-tips-south-florida",
    title: "Video Podcasting 101: Growth Hacks for 2026",
    excerpt: "Master video podcasting with pro tips on lighting, gear, and strategy. Stop being heard and start being seen with our ultimate guide.",
    category: "Video Production",
    date: "Feb 2, 2026",
    readTime: "8 min read",
    image: "/blog-video-podcasting-1.png"
  },
];

/* PLACEHOLDER POSTS - Hidden from display, kept as templates for future content
const placeholderPosts = [
  {
    id: 1,
    slug: null,
    title: "5 Tips for Your First Podcast Recording Session",
    excerpt: "Nervous about your first time in the studio? Here's how to prepare, what to expect, and how to sound like a pro from day one.",
    category: "Tips & Tricks",
    date: "Jan 28, 2026",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=800&h=450&fit=crop"
  },
  {
    id: 2,
    slug: null,
    title: "Why Short-Form Video is Dominating Social Media in 2026",
    excerpt: "From TikTok to Reels to Shorts—understanding why vertical video gets 3x more engagement and how to leverage it for your brand.",
    category: "Industry Insights",
    date: "Jan 25, 2026",
    readTime: "7 min read",
    image: "https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=800&h=450&fit=crop"
  },
  {
    id: 3,
    slug: null,
    title: "The Equipment Behind Echo Studios: A Behind-the-Scenes Look",
    excerpt: "Ever wondered what makes our studio sound and look so good? Take a peek at the Sony 4K cameras, Shure mics, and pro lighting we use.",
    category: "Behind the Scenes",
    date: "Jan 20, 2026",
    readTime: "4 min read",
    image: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=800&h=450&fit=crop"
  },
  {
    id: 4,
    slug: null,
    title: "How to Repurpose One Recording Into 30 Pieces of Content",
    excerpt: "Stop creating content from scratch every day. Learn our content multiplication framework that turns one session into a month of posts.",
    category: "Content Strategy",
    date: "Jan 15, 2026",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1559523161-0fc0d8b38a7a?w=800&h=450&fit=crop"
  },
  {
    id: 5,
    slug: null,
    title: "Podcast vs. YouTube: Which Platform Should You Focus On?",
    excerpt: "Both platforms have pros and cons. Here's how to decide where to invest your time based on your goals, audience, and resources.",
    category: "Platform Strategy",
    date: "Jan 10, 2026",
    readTime: "8 min read",
    image: "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=800&h=450&fit=crop"
  },
  {
    id: 6,
    slug: null,
    title: "Client Spotlight: How Brand X Grew to 100K Followers",
    excerpt: "A deep dive into how one of our clients used consistent studio sessions and viral edits to build a massive audience in just 6 months.",
    category: "Case Study",
    date: "Jan 5, 2026",
    readTime: "10 min read",
    image: "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=800&h=450&fit=crop"
  }
];
/* END OF PLACEHOLDER POSTS */

export default function Blog() {
  // Force scroll to top on page load
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-emerald-600/30">
      <SEOHead 
        title="Echo Studios Blog | Podcast Tips & Video Production Insights"
        description="Expert tips on podcast editing, video production, and content strategy. Learn how to grow your audience with viral reels and professional studio content."
        canonicalPath="/blog"
      />
      <Navbar />
      
      <main className="pt-24 md:pt-32">
        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="py-16 md:py-24 bg-background"
          aria-labelledby="blog-heading"
        >
          <div className="container mx-auto px-4">
            <h1 id="blog-heading" className="text-xs font-display font-semibold tracking-[0.5em] text-emerald-500 uppercase mb-4 text-center">
              ECHO BLOG
            </h1>
            <p className="text-4xl md:text-5xl font-display font-bold text-white text-center mb-4">
              Latest News & Tips
            </p>
            <p className="text-gray-400 text-base md:text-lg text-center max-w-2xl mx-auto mb-16">
              Insights, strategies, and behind-the-scenes content from South Florida's premier podcast studio.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {blogPosts.map((post, index) => {
                const CardContent = (
                  <>
                    <div className="aspect-video overflow-hidden">
                      <img 
                        src={post.image} 
                        alt={post.title}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-6">
                      <div className="flex items-center gap-4 mb-4">
                        <span className="px-3 py-1 bg-emerald-600/20 text-emerald-400 text-xs font-semibold rounded-full">
                          {post.category}
                        </span>
                      </div>
                      <h2 className="text-xl font-bold text-white mb-3 group-hover:text-emerald-400 transition-colors">
                        {post.title}
                      </h2>
                      <p className="text-gray-400 text-sm mb-4 line-clamp-2">
                        {post.excerpt}
                      </p>
                      <div className="flex items-center justify-between text-gray-500 text-xs">
                        <div className="flex items-center gap-4">
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {post.date}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {post.readTime}
                          </span>
                        </div>
                        <span className="flex items-center gap-1 text-emerald-500 group-hover:gap-2 transition-all">
                          Read <ArrowRight className="w-3 h-3" />
                        </span>
                      </div>
                    </div>
                  </>
                );

                return post.slug ? (
                  <motion.div
                    key={post.id}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                  >
                    <Link 
                      href={post.slug}
                      className="block group bg-white/[0.02] border border-white/10 rounded-2xl overflow-hidden hover:border-emerald-500/30 transition-all duration-300 cursor-pointer"
                    >
                      {CardContent}
                    </Link>
                  </motion.div>
                ) : (
                  <motion.article
                    key={post.id}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                    className="group bg-white/[0.02] border border-white/10 rounded-2xl overflow-hidden hover:border-emerald-500/30 transition-all duration-300"
                  >
                    {CardContent}
                  </motion.article>
                );
              })}
            </div>

            <div className="text-center mt-16">
              <p className="text-gray-500 text-sm">
                More articles coming soon. Want to be notified?
              </p>
              <Link href="/" className="inline-block mt-4 text-emerald-500 hover:text-emerald-400 font-medium transition-colors">
                Book a session and join our newsletter
              </Link>
            </div>
          </div>
        </motion.section>
      </main>

      <Footer />
    </div>
  );
}
