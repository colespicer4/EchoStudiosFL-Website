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

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/work" component={Work} />
      <Route path="/blog" component={Blog} />
      <Route path="/blog/video-podcasting-tips-south-florida" component={BlogVideoPodcasting} />
      <Route path="/blog/pro-podcast-audio-tips-boca-raton" component={BlogAudioTips} />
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
