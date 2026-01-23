import Hero from "@/components/hero";
import { Progress } from "@/components/ui/progress";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-blue-600/30">
      <Hero />
      
      {/* Calculator Section */}
      <div id="calculator" className="min-h-screen flex flex-col items-center justify-center bg-background border-t border-white/5 px-4">
        <div className="max-w-4xl w-full text-center space-y-12">
          <div className="space-y-4">
            <h2 className="text-4xl md:text-5xl font-extrabold text-ice-white tracking-tight">
              Package Calculator
            </h2>
            <p className="text-platinum/60 text-lg tracking-wide uppercase">
              Configure your production workflow
            </p>
          </div>

          <div className="bg-card p-8 border border-white/5 space-y-8 shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-blue-600 to-transparent opacity-50" />
            
            <div className="space-y-4">
              <div className="flex justify-between text-sm font-medium text-platinum">
                <span>Configuration Progress</span>
                <span className="text-blue-500">45%</span>
              </div>
              <Progress value={45} className="h-1 bg-white/5" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
              <div className="p-6 border border-white/5 bg-white/[0.02] space-y-2">
                <h3 className="text-blue-500 font-bold uppercase text-xs tracking-widest">Selected Tier</h3>
                <p className="text-ice-white text-xl font-medium">Professional Studio</p>
              </div>
              <div className="p-6 border border-white/5 bg-white/[0.02] space-y-2">
                <h3 className="text-blue-500 font-bold uppercase text-xs tracking-widest">Monthly Credits</h3>
                <p className="text-ice-white text-xl font-medium">4 Sessions / Month</p>
              </div>
            </div>

            <div className="pt-8 text-center">
              <p className="text-platinum/40 italic">Calculator logic and inputs coming in the next iteration.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
