import { Link, useLocation } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { Logo } from "./Logo";
import { Button } from "./ui/button";
import { Menu, X, ArrowRight } from "lucide-react";
import { useState } from "react";

const navLinks = [
  { name: "Features", href: "#features" },
  { name: "Workflow", href: "#workflow" },
  { name: "Portals", href: "#portals" },
];

export const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const isLanding = location.pathname === "/";

  const { scrollY } = useScroll();
  const headerBg = useTransform(
    scrollY,
    [0, 100],
    ["rgba(var(--background), 0)", "rgba(var(--background), 0.95)"]
  );
  const headerBorder = useTransform(
    scrollY,
    [0, 100],
    ["rgba(var(--border), 0)", "rgba(var(--border), 0.5)"]
  );

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] }}
      className="fixed top-0 left-0 right-0 z-50"
      style={{
        backgroundColor: "hsl(var(--background) / 0.8)",
        backdropFilter: "blur(12px)",
        borderBottom: "1px solid hsl(var(--border) / 0.3)",
      }}
    >
      <div className="container mx-auto px-4">
        <div className="h-20 flex items-center justify-between">
          <Link to="/" className="relative z-10">
            <Logo size="md" />
          </Link>

          {/* Desktop Navigation */}
          {isLanding && (
            <nav className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="relative px-5 py-2 text-muted-foreground hover:text-foreground transition-colors font-medium group"
                >
                  {link.name}
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-primary rounded-full group-hover:w-1/2 transition-all duration-300" />
                </a>
              ))}
            </nav>
          )}

          <div className="hidden md:flex items-center gap-4">
            <Button variant="ghost" className="font-medium" asChild>
              <Link to="/login">Sign In</Link>
            </Button>
            <Button 
              className="group relative overflow-hidden bg-primary hover:bg-primary text-primary-foreground px-6 rounded-full font-semibold"
              asChild
            >
              <Link to="/login">
                <span className="relative z-10 flex items-center">
                  Get Started
                  <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 -mr-2 text-foreground"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <motion.div
        initial={false}
        animate={{ 
          height: mobileMenuOpen ? "auto" : 0,
          opacity: mobileMenuOpen ? 1 : 0
        }}
        className="md:hidden overflow-hidden bg-background border-t border-border"
      >
        <div className="container mx-auto px-4 py-6 space-y-4">
          {isLanding && navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="block text-lg font-medium text-muted-foreground hover:text-foreground transition-colors py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <div className="pt-4 border-t border-border space-y-3">
            <Button variant="outline" className="w-full justify-center" asChild>
              <Link to="/login">Sign In</Link>
            </Button>
            <Button className="w-full justify-center bg-primary" asChild>
              <Link to="/login">Get Started</Link>
            </Button>
          </div>
        </div>
      </motion.div>
    </motion.header>
  );
};
