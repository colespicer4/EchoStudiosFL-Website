import { useEffect } from "react";
import { motion } from "framer-motion";
import { Calendar, Clock, ArrowRight } from "lucide-react";
import { Link } from "wouter";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import SEOHead from "@/components/seo-head";

const getYouTubeThumbnail = (youtubeId: string | undefined, fallbackImage: string): string => {
  if (youtubeId) {
    return `https://img.youtube.com/vi/${youtubeId}/maxresdefault.jpg`;
  }
  return fallbackImage;
};

const blogPosts = [
  {
    id: 18,
    slug: "/blog/podcast-clips-boca-raton-alzheimers",
    title: "How Echo Studios Turns Podcasts into Viral Clips: Dr. Josh Helman",
    excerpt: "Learn how we transform podcasts into scroll-stopping content. Dr. Josh Helman discusses Alzheimer's prevention on the Molding You Podcast.",
    category: "Health & Wellness",
    date: "Feb 2, 2026",
    readTime: "5 min read",
    youtubeId: "Op7Er8P8YXk",
    image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=800&h=450&fit=crop"
  },
  {
    id: 17,
    slug: "/blog/legal-leader-kevin-sobel-podcast",
    title: "From Intern to Legal Leader: Kevin Sobel's Blueprint",
    excerpt: "A raw look at what it takes to grow from an intern to a legal leader. Why podcast clips matter for attorneys in Boca Raton.",
    category: "Legal",
    date: "Feb 2, 2026",
    readTime: "5 min read",
    youtubeId: "AfBIZWFAxQY",
    image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800&h=450&fit=crop"
  },
  {
    id: 16,
    slug: "/blog/mindset-success-dakota-frazier",
    title: "How Mindset Drives Success: Executive Coach Dakota Frazier",
    excerpt: "Stop chasing the algorithm, start running toward the storm. Break down the psychology behind high-level achievement.",
    category: "Business Coaching",
    date: "Feb 2, 2026",
    readTime: "5 min read",
    youtubeId: "qDgvl7GVBCg",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=450&fit=crop"
  },
  {
    id: 15,
    slug: "/blog/crash-queen-remote-law-firm-ai",
    title: "The Crash Queen's Blueprint: Remote Teams, AI, and Dominating PI Law",
    excerpt: "How to build a fully remote, tech-forward law firm. Jennifer Netska and Marya Ryan break down the future of legal practice.",
    category: "Legal",
    date: "Feb 2, 2026",
    readTime: "5 min read",
    youtubeId: "inw_J9DJ5UU",
    image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800&h=450&fit=crop"
  },
  {
    id: 14,
    slug: "/blog/trial-lawyer-trucking-cases-boca-raton",
    title: "The Trial Lawyer's Blueprint: How to Win Trucking Cases",
    excerpt: "Securing multi-million-dollar results in catastrophic trucking cases. Ryan and Kali Wechsler share their strategies.",
    category: "Legal",
    date: "Feb 2, 2026",
    readTime: "5 min read",
    youtubeId: undefined,
    image: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800&h=450&fit=crop"
  },
  {
    id: 13,
    slug: "/blog/sherwin-williams-design-future-color",
    title: "Inside the Design Industry: Sherwin-Williams & The Future of Color",
    excerpt: "Discover sustainability at scale, wellness paint technology, and how global color trends are set years in advance.",
    category: "Design",
    date: "Feb 2, 2026",
    readTime: "5 min read",
    youtubeId: "vP4EZTFlq3I",
    image: "https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=800&h=450&fit=crop"
  },
  {
    id: 12,
    slug: "/blog/design-renovations-greenwashing-south-florida",
    title: "The Truth About Design, Renovations, and Greenwashing in South Florida",
    excerpt: "Caught between style and rising costs? Learn renovation reality, where to splurge vs save, and Florida outdoor truths.",
    category: "Design",
    date: "Feb 2, 2026",
    readTime: "5 min read",
    youtubeId: "OrDzlKBNmpk",
    image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800&h=450&fit=crop"
  },
  {
    id: 11,
    slug: "/blog/med-spa-ideal-image-collapse",
    title: "The Corporate Collapse: Why Ideal Image is Selling Off",
    excerpt: "The med spa industry is shaking up. Learn why profit over patients leads to corporate failure.",
    category: "Health & Beauty",
    date: "Feb 2, 2026",
    readTime: "5 min read",
    youtubeId: "6pSpkCgK8Rs",
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=800&h=450&fit=crop"
  },
  {
    id: 10,
    slug: "/blog/ny-florida-migration-ai-real-estate",
    title: "Why People Are Fleeing NY for Florida & How AI Sells Homes",
    excerpt: "The migration from NY to Florida and why pre-qualification letters are dangerous in real estate.",
    category: "Real Estate",
    date: "Feb 2, 2026",
    readTime: "5 min read",
    youtubeId: "fNLr7qi6A1w",
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&h=450&fit=crop"
  },
  {
    id: 9,
    slug: "/blog/litigator-fee-shifting-contracts",
    title: "The Litigator's Blueprint: How Fee Shifting Turns a $30K Lawsuit Into a Nightmare",
    excerpt: "Hidden risks in South Florida business contracts. Learn about fee shifting dangers and contract red flags.",
    category: "Legal",
    date: "Feb 2, 2026",
    readTime: "5 min read",
    youtubeId: "inw_J9DJ5UU",
    image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=800&h=450&fit=crop"
  },
  {
    id: 8,
    slug: "/blog/pro-podcast-audio-tips-boca-raton",
    title: "Pro Audio Secrets: Making Your Podcast Sound Like a Record",
    excerpt: "Learn how to achieve studio-quality sound. From acoustic treatment to EQ, discover why your home studio sounds thin and how to fix it.",
    category: "Audio Engineering",
    date: "Feb 2, 2026",
    readTime: "7 min read",
    youtubeId: undefined,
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
    youtubeId: undefined,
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
                        src={getYouTubeThumbnail(post.youtubeId, post.image)} 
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
          </div>
        </motion.section>
      </main>

      <Footer />
    </div>
  );
}
