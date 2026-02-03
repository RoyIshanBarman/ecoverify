import { Logo } from "./Logo";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight, Linkedin, Twitter, Github } from "lucide-react";

const footerLinks = {
  portals: [
    { name: "Student Portal", href: "/student" },
    { name: "Teacher Portal", href: "/teacher" },
    { name: "Admin Portal", href: "/admin" },
    { name: "Executive Portal", href: "/executive" },
  ],
  platform: [
    { name: "Features", href: "#features" },
    { name: "Workflow", href: "#workflow" },
    { name: "Security", href: "#" },
    { name: "API Docs", href: "#" },
  ],
  company: [
    { name: "About Us", href: "#" },
    { name: "Contact", href: "#" },
    { name: "Privacy Policy", href: "#" },
    { name: "Terms of Service", href: "#" },
  ],
};

export const Footer = () => {
  return (
    <footer className="relative bg-foreground text-background overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-eco-leaf/10 rounded-full blur-3xl" />

      {/* Main footer content */}
      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 mb-16">
          {/* Brand column */}
          <div className="lg:col-span-4">
            <Logo variant="light" size="lg" />
            <p className="text-background/60 mt-6 max-w-sm leading-relaxed">
              Transforming academic examinations with 100% paperless, AI-powered solutions. 
              Building a sustainable future for education.
            </p>
            
            {/* Social links */}
            <div className="flex gap-4 mt-8">
              {[Twitter, Linkedin, Github].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-10 h-10 rounded-full border border-background/20 flex items-center justify-center hover:bg-background/10 hover:border-background/40 transition-all"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Links columns */}
          <div className="lg:col-span-8">
            <div className="grid sm:grid-cols-3 gap-8">
              {Object.entries(footerLinks).map(([category, links]) => (
                <div key={category}>
                  <h4 className="font-display font-bold text-sm uppercase tracking-wider mb-6">
                    {category}
                  </h4>
                  <ul className="space-y-4">
                    {links.map((link) => (
                      <li key={link.name}>
                        <Link
                          to={link.href}
                          className="group flex items-center text-background/60 hover:text-background transition-colors"
                        >
                          {link.name}
                          <ArrowUpRight 
                            size={14} 
                            className="ml-1 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" 
                          />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-background/10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-background/40 text-sm">
              © {new Date().getFullYear()} Eco Verify. All rights reserved.
            </p>
            
            {/* Environmental impact badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-3 px-5 py-3 rounded-full bg-background/5 border border-background/10"
            >
              <div className="w-3 h-3 rounded-full bg-eco-leaf animate-pulse" />
              <span className="text-sm">
                <span className="text-eco-leaf font-semibold">2M+ pages</span>
                <span className="text-background/60"> saved this year</span>
              </span>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Large decorative text */}
      <div className="absolute bottom-0 left-0 right-0 overflow-hidden pointer-events-none select-none">
        <div className="text-[20vw] font-display font-black text-background/[0.02] leading-none whitespace-nowrap">
          ECO VERIFY
        </div>
      </div>
    </footer>
  );
};
