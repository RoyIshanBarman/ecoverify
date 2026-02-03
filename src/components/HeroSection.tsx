import { motion } from "framer-motion";
import { Button } from "./ui/button";
import { ArrowRight, Play } from "lucide-react";
import { Link } from "react-router-dom";

export const HeroSection = () => {
  return (
    <section className="relative min-h-[100vh] overflow-hidden bg-background">
      {/* Optimized CSS-animated blob shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[40%] -right-[20%] w-[80%] h-[80%] rounded-full bg-gradient-to-br from-eco-sage/30 to-eco-leaf/10 blur-3xl animate-blob-slow will-change-transform" />
        <div className="absolute -bottom-[30%] -left-[20%] w-[60%] h-[60%] rounded-full bg-gradient-to-tr from-eco-moss/20 to-primary/10 blur-3xl animate-blob-slow-reverse will-change-transform" />
      </div>

      {/* Grain texture overlay */}
      <div 
        className="absolute inset-0 opacity-[0.015] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        }}
      />

      <div className="container mx-auto px-4 pt-32 pb-20 relative z-10">
        <div className="grid lg:grid-cols-12 gap-8 items-center min-h-[calc(100vh-12rem)]">
          {/* Left content - takes 7 columns */}
          <motion.div 
            className="lg:col-span-7 space-y-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            {/* Eyebrow with number */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-4"
            >
              <span className="text-[10rem] font-display font-black text-primary/5 leading-none select-none absolute -left-4 -top-16 lg:static lg:text-[8rem]">
                01
              </span>
              <div className="relative">
                <span className="inline-flex items-center px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-primary border-l-2 border-primary">
                  100% Paperless Platform
                </span>
              </div>
            </motion.div>

            {/* Main heading - editorial style */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
            >
              <h1 className="font-display text-[clamp(2.5rem,8vw,6rem)] font-black leading-[0.9] tracking-tight">
                <span className="block">Examinations</span>
                <span className="block text-primary relative">
                  Reimagined
                  <svg
                    className="absolute -bottom-2 left-0 w-full h-3 text-eco-amber/60"
                    viewBox="0 0 200 12"
                    preserveAspectRatio="none"
                  >
                    <path
                      d="M0,8 Q50,0 100,8 T200,8"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </h1>
            </motion.div>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-lg md:text-xl text-muted-foreground max-w-lg leading-relaxed"
            >
              Transform your institution's entire examination lifecycle with AI-powered 
              automation. Zero paper. Maximum efficiency. Complete peace of mind.
            </motion.p>

            {/* CTA Group */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-wrap items-center gap-4 pt-4"
            >
              <Button 
                size="lg" 
                className="group relative overflow-hidden bg-primary hover:bg-primary text-primary-foreground px-8 py-7 text-base font-semibold rounded-full transition-all duration-300 hover:shadow-xl hover:shadow-primary/25"
                asChild
              >
                <Link to="/login">
                  <span className="relative z-10 flex items-center">
                    Start Free Trial
                    <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={18} />
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-eco-moss to-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                </Link>
              </Button>
              
              <button className="group flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors">
                <span className="w-12 h-12 rounded-full border-2 border-current flex items-center justify-center group-hover:bg-primary group-hover:border-primary group-hover:text-primary-foreground transition-all">
                  <Play size={16} fill="currentColor" />
                </span>
                <span className="font-medium">Watch Demo</span>
              </button>
            </motion.div>
          </motion.div>

          {/* Right side - floating cards showcase */}
          <motion.div 
            className="lg:col-span-5 relative h-[500px] hidden lg:block"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            {/* Optimized static cards with CSS hover effects */}
            <div className="absolute top-8 right-0 w-72 bg-card rounded-2xl p-6 shadow-2xl shadow-primary/10 border border-border/50 hover:-translate-y-2 transition-transform duration-300">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-eco-leaf/20 flex items-center justify-center">
                  <span className="text-eco-leaf font-bold">AI</span>
                </div>
                <div>
                  <p className="font-semibold text-sm">Question Paper Generated</p>
                  <p className="text-xs text-muted-foreground">Just now</p>
                </div>
              </div>
              <div className="space-y-2">
                <div className="h-2 bg-secondary rounded-full w-full" />
                <div className="h-2 bg-secondary rounded-full w-4/5" />
                <div className="h-2 bg-secondary rounded-full w-3/5" />
              </div>
            </div>

            <div className="absolute top-32 left-0 w-64 bg-card rounded-2xl p-5 shadow-xl shadow-primary/5 border border-border/50 hover:-translate-y-2 transition-transform duration-300">
              <p className="text-xs uppercase tracking-wider text-muted-foreground mb-2">Approval Status</p>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-eco-amber animate-pulse" />
                <span className="font-semibold">Pending Review</span>
              </div>
              <div className="mt-3 flex -space-x-2">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="w-8 h-8 rounded-full bg-secondary border-2 border-card" />
                ))}
              </div>
            </div>

            <div className="absolute bottom-16 right-8 w-56 bg-primary text-primary-foreground rounded-2xl p-5 hover:-translate-y-2 transition-transform duration-300">
              <p className="text-xs uppercase tracking-wider opacity-70 mb-1">Trees Saved</p>
              <p className="text-4xl font-display font-black">12,847</p>
              <p className="text-sm opacity-70 mt-1">This semester</p>
            </div>
          </motion.div>
        </div>

        {/* Bottom stats - editorial strip */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mt-auto pt-16"
        >
          <div className="flex flex-wrap items-center justify-between gap-8 py-8 border-t border-border/50">
            {[
              { label: "Institutions", value: "50+" },
              { label: "Papers Generated", value: "10K+" },
              { label: "Pages Saved", value: "2M+" },
              { label: "CO₂ Reduced", value: "48T" },
            ].map((stat, i) => (
              <div key={i} className="flex items-baseline gap-3">
                <span className="text-3xl md:text-4xl font-display font-black text-primary">
                  {stat.value}
                </span>
                <span className="text-sm text-muted-foreground uppercase tracking-wider">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Optimized CSS scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce-slow">
        <div className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex justify-center pt-2">
          <div className="w-1 h-2 rounded-full bg-muted-foreground/50 animate-scroll-dot" />
        </div>
      </div>
    </section>
  );
};
