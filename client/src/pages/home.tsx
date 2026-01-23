import Hero from "@/components/hero";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-neon-purple/30">
      <Hero />
      
      {/* Placeholder for next section */}
      <div id="calculator" className="min-h-screen flex items-center justify-center bg-background border-t border-white/5">
        <div className="text-center text-muted-foreground">
          <h2 className="text-4xl font-display mb-4">Calculator Section</h2>
          <p>Coming Soon</p>
        </div>
      </div>
    </div>
  );
}
