import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { 
  GraduationCap, 
  BookOpen, 
  Settings, 
  Crown,
  ArrowRight,
  LucideIcon,
  Check
} from "lucide-react";
import { Link } from "react-router-dom";

interface PortalData {
  icon: LucideIcon;
  title: string;
  role: string;
  description: string;
  features: string[];
  href: string;
  gradient: string;
  accent: string;
}

const portals: PortalData[] = [
  {
    icon: GraduationCap,
    title: "Student",
    role: "Students",
    description: "Access your courses, exam schedules, and seating arrangements all in one place.",
    features: [
      "View enrolled courses",
      "Examination timetable",
      "Seating arrangement",
      "Real-time notifications",
    ],
    href: "/student",
    gradient: "from-eco-leaf to-eco-moss",
    accent: "bg-eco-leaf",
  },
  {
    icon: BookOpen,
    title: "Teacher",
    role: "Faculty",
    description: "Create and manage comprehensive question banks with intelligent tagging.",
    features: [
      "Create question banks",
      "Difficulty tagging",
      "Bloom's taxonomy",
      "Subject organization",
    ],
    href: "/teacher",
    gradient: "from-eco-moss to-primary",
    accent: "bg-eco-moss",
  },
  {
    icon: Settings,
    title: "Admin",
    role: "Administrators",
    description: "Leverage AI tools to generate papers, schedules, and seating arrangements.",
    features: [
      "AI paper generation",
      "Timetable creation",
      "Seating optimization",
      "Approval submission",
    ],
    href: "/admin",
    gradient: "from-primary to-eco-forest",
    accent: "bg-primary",
  },
  {
    icon: Crown,
    title: "Executive",
    role: "Leadership",
    description: "Final authority on all examination materials with complete oversight.",
    features: [
      "Final approval",
      "Review submissions",
      "Request revisions",
      "Publish to students",
    ],
    href: "/executive",
    gradient: "from-eco-amber to-eco-earth",
    accent: "bg-eco-amber",
  },
];

export const PortalsSection = () => {
  const [activePortal, setActivePortal] = useState(0);
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  const currentPortal = portals[activePortal];

  return (
    <section id="portals" className="py-32 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/30 to-background" />
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Section header */}
        <div ref={sectionRef} className="max-w-3xl mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <span className="text-[12rem] font-display font-black text-primary/5 leading-none block -mb-16 select-none">
              04
            </span>
            <span className="inline-block px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-primary border-l-2 border-primary mb-6">
              User Portals
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-black leading-[1.1] mb-6">
              Four Dedicated Portals,
              <span className="text-primary block">One Unified System</span>
            </h2>
          </motion.div>
        </div>

        {/* Interactive portal showcase */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Left - Portal selector tabs */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-4 space-y-3"
          >
            {portals.map((portal, index) => (
              <button
                key={portal.title}
                onClick={() => setActivePortal(index)}
                className={`w-full text-left p-5 rounded-2xl transition-all duration-300 group ${
                  activePortal === index
                    ? "bg-card shadow-xl shadow-primary/10 border border-primary/20"
                    : "hover:bg-card/50"
                }`}
              >
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${portal.gradient} flex items-center justify-center transition-transform ${activePortal === index ? "scale-110" : "group-hover:scale-105"}`}>
                    <portal.icon size={24} className="text-primary-foreground" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-display font-bold text-lg">{portal.title} Portal</h3>
                    <p className="text-sm text-muted-foreground">{portal.role}</p>
                  </div>
                  <ArrowRight 
                    size={18} 
                    className={`text-primary transition-all ${activePortal === index ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-2"}`} 
                  />
                </div>
              </button>
            ))}
          </motion.div>

          {/* Right - Active portal details */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="lg:col-span-8"
          >
            <motion.div
              key={activePortal}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="bg-card rounded-3xl border border-border/50 overflow-hidden"
            >
              {/* Header stripe */}
              <div className={`h-2 bg-gradient-to-r ${currentPortal.gradient}`} />
              
              <div className="p-8 md:p-12">
                <div className="grid md:grid-cols-2 gap-8">
                  {/* Description */}
                  <div>
                    <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full ${currentPortal.accent}/10 mb-6`}>
                      <currentPortal.icon size={18} className="text-primary" />
                      <span className="text-sm font-semibold">{currentPortal.title} Portal</span>
                    </div>
                    <h3 className="font-display text-2xl md:text-3xl font-bold mb-4">
                      {currentPortal.description}
                    </h3>
                    <Link
                      to={currentPortal.href}
                      className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-primary to-eco-moss text-primary-foreground rounded-full font-semibold hover:shadow-lg hover:shadow-primary/25 transition-all hover:gap-4"
                    >
                      Access Portal
                      <ArrowRight size={18} />
                    </Link>
                  </div>

                  {/* Features list */}
                  <div className="space-y-4">
                    <h4 className="text-sm font-bold uppercase tracking-wider text-muted-foreground mb-6">
                      Key Features
                    </h4>
                    {currentPortal.features.map((feature, i) => (
                      <motion.div
                        key={feature}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: i * 0.1 }}
                        className="flex items-center gap-4 p-4 rounded-xl bg-secondary/50"
                      >
                        <div className={`w-8 h-8 rounded-lg ${currentPortal.accent} flex items-center justify-center`}>
                          <Check size={16} className="text-primary-foreground" />
                        </div>
                        <span className="font-medium">{feature}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
