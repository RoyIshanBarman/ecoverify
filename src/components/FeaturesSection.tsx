import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { 
  FileText, 
  Calendar, 
  Users, 
  Brain, 
  Shield, 
  Leaf,
  LucideIcon
} from "lucide-react";

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  index: number;
  isLarge?: boolean;
}

const FeatureCard = ({ icon: Icon, title, description, index, isLarge }: FeatureCardProps) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.1, ease: [0.21, 0.47, 0.32, 0.98] }}
      className={`group relative ${isLarge ? "md:col-span-2 md:row-span-2" : ""}`}
    >
      <div className={`relative h-full bg-card rounded-3xl border border-border/50 overflow-hidden transition-all duration-500 hover:border-primary/30 hover:shadow-2xl hover:shadow-primary/5 ${isLarge ? "p-10" : "p-7"}`}>
        {/* Hover gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-eco-amber/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        
        {/* Number watermark */}
        <span className="absolute -top-4 -right-2 text-[8rem] font-display font-black text-primary/[0.03] leading-none select-none">
          {String(index + 1).padStart(2, "0")}
        </span>

        <div className="relative z-10">
          {/* Icon */}
          <div className={`${isLarge ? "w-16 h-16" : "w-12 h-12"} rounded-2xl bg-gradient-to-br from-primary to-eco-moss flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
            <Icon className="text-primary-foreground" size={isLarge ? 28 : 22} />
          </div>

          {/* Content */}
          <h3 className={`font-display ${isLarge ? "text-2xl" : "text-lg"} font-bold mb-3 group-hover:text-primary transition-colors`}>
            {title}
          </h3>
          <p className={`text-muted-foreground leading-relaxed ${isLarge ? "text-base" : "text-sm"}`}>
            {description}
          </p>

          {/* Arrow indicator */}
          <div className="mt-6 flex items-center text-primary opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-0 group-hover:translate-x-2">
            <span className="text-sm font-medium">Learn more</span>
            <svg className="w-4 h-4 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const features = [
  {
    icon: Brain,
    title: "AI-Powered Paper Generation",
    description: "Our intelligent algorithms analyze question banks to generate perfectly balanced papers with optimal difficulty distribution, no repetition, and complete curriculum coverage.",
    isLarge: true,
  },
  {
    icon: FileText,
    title: "Digital Question Banks",
    description: "Teachers create comprehensive question banks tagged by subject, difficulty, and Bloom's taxonomy.",
  },
  {
    icon: Calendar,
    title: "Smart Timetabling",
    description: "AI-powered scheduling that considers courses, student distribution, and room capacity.",
  },
  {
    icon: Users,
    title: "Automated Seating",
    description: "Generate optimal seating plans based on student count, courses, and room capacity.",
  },
  {
    icon: Shield,
    title: "Multi-Level Approval",
    description: "Robust review system with Chief Executive final approval for all examination materials.",
  },
  {
    icon: Leaf,
    title: "Zero Paper Impact",
    description: "Complete digital workflow from enrollment to results — no printing required.",
    isLarge: true,
  },
];

export const FeaturesSection = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section id="features" className="py-32 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      
      <div className="container mx-auto px-4">
        {/* Section header - editorial style */}
        <div ref={sectionRef} className="grid lg:grid-cols-12 gap-8 mb-20">
          <motion.div
            className="lg:col-span-5"
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <span className="text-[12rem] font-display font-black text-primary/5 leading-none block -mb-16 select-none">
              02
            </span>
            <span className="inline-block px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-primary border-l-2 border-primary mb-6">
              Platform Features
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-black leading-[1.1]">
              Built for Modern
              <span className="text-primary block">Education</span>
            </h2>
          </motion.div>

          <motion.div
            className="lg:col-span-6 lg:col-start-7 flex items-end"
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <p className="text-lg text-muted-foreground leading-relaxed max-w-lg">
              A comprehensive platform that digitizes every aspect of academic examination management, 
              powered by cutting-edge AI and designed with sustainability at its core.
            </p>
          </motion.div>
        </div>

        {/* Bento grid layout */}
        <div className="grid md:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <FeatureCard
              key={feature.title}
              {...feature}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
