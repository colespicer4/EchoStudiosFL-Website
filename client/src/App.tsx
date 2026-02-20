import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/home";
import Work from "@/pages/work";
import Blog from "@/pages/blog";
import BlogVideoPodcasting from "@/pages/blog-video-podcasting";
import BlogAudioTips from "@/pages/blog-audio-tips";
import BlogDrJoshHelman from "@/pages/blog-dr-josh-helman";
import BlogKevinSobel from "@/pages/blog-kevin-sobel";
import BlogDakotaFrazier from "@/pages/blog-dakota-frazier";
import BlogCrashQueen from "@/pages/blog-crash-queen";
import BlogWechsler from "@/pages/blog-wechsler";
import BlogSherwinWilliams from "@/pages/blog-sherwin-williams";
import BlogDesignRenovations from "@/pages/blog-design-renovations";
import BlogMedSpa from "@/pages/blog-med-spa";
import BlogRealEstate from "@/pages/blog-real-estate";
import BlogCullenObrien from "@/pages/blog-cullen-obrien";
import PrivacyPolicy from "@/pages/privacy-policy";
import TermsOfService from "@/pages/terms-of-service";
import SMSCompliance from "@/pages/sms-compliance";
import BookPage from "@/pages/book";
import CustomQuote from "@/pages/custom-quote";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/book" component={BookPage} />
      <Route path="/custom-quote" component={CustomQuote} />
      <Route path="/work" component={Work} />
      <Route path="/blog" component={Blog} />
      <Route path="/privacy-policy" component={PrivacyPolicy} />
      <Route path="/terms-of-service" component={TermsOfService} />
      <Route path="/sms-compliance" component={SMSCompliance} />
      <Route path="/blog/video-podcasting-tips-south-florida" component={BlogVideoPodcasting} />
      <Route path="/blog/pro-podcast-audio-tips-boca-raton" component={BlogAudioTips} />
      <Route path="/blog/podcast-clips-boca-raton-alzheimers" component={BlogDrJoshHelman} />
      <Route path="/blog/legal-leader-kevin-sobel-podcast" component={BlogKevinSobel} />
      <Route path="/blog/mindset-success-dakota-frazier" component={BlogDakotaFrazier} />
      <Route path="/blog/crash-queen-remote-law-firm-ai" component={BlogCrashQueen} />
      <Route path="/blog/trial-lawyer-trucking-cases-boca-raton" component={BlogWechsler} />
      <Route path="/blog/sherwin-williams-design-future-color" component={BlogSherwinWilliams} />
      <Route path="/blog/design-renovations-greenwashing-south-florida" component={BlogDesignRenovations} />
      <Route path="/blog/med-spa-ideal-image-collapse" component={BlogMedSpa} />
      <Route path="/blog/ny-florida-migration-ai-real-estate" component={BlogRealEstate} />
      <Route path="/blog/litigator-fee-shifting-contracts" component={BlogCullenObrien} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
