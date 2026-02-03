import { motion } from "framer-motion";

interface LogoProps {
  size?: "sm" | "md" | "lg";
  showText?: boolean;
  variant?: "light" | "dark";
}

export const Logo = ({ size = "md", showText = true, variant = "dark" }: LogoProps) => {
  const sizes = {
    sm: { icon: 32, text: "text-lg", spacing: "gap-2" },
    md: { icon: 40, text: "text-xl", spacing: "gap-3" },
    lg: { icon: 48, text: "text-2xl", spacing: "gap-3" },
  };

  const textColor = variant === "light" ? "text-background" : "text-foreground";
  const accentColor = variant === "light" ? "text-eco-amber" : "text-primary";

  return (
    <motion.div 
      className={`flex items-center ${sizes[size].spacing}`}
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.2 }}
    >
      {/* Custom leaf icon */}
      <div className="relative">
        <svg 
          width={sizes[size].icon} 
          height={sizes[size].icon} 
          viewBox="0 0 48 48" 
          fill="none"
          className="text-primary"
        >
          {/* Organic leaf shape */}
          <path
            d="M24 4C24 4 36 12 36 24C36 36 24 44 24 44C24 44 12 36 12 24C12 12 24 4 24 4Z"
            fill="currentColor"
            className="drop-shadow-sm"
          />
          {/* Leaf vein */}
          <path
            d="M24 12V36"
            stroke={variant === "light" ? "hsl(var(--background))" : "hsl(var(--primary-foreground))"}
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.6"
          />
          <path
            d="M24 18L18 24M24 24L30 30M24 30L20 34"
            stroke={variant === "light" ? "hsl(var(--background))" : "hsl(var(--primary-foreground))"}
            strokeWidth="1.5"
            strokeLinecap="round"
            opacity="0.4"
          />
        </svg>
        {/* Glow effect */}
        <div className="absolute inset-0 bg-primary/30 blur-xl rounded-full scale-75" />
      </div>
      
      {showText && (
        <div className={`font-display font-black tracking-tight ${sizes[size].text}`}>
          <span className={textColor}>eco</span>
          <span className={accentColor}>verify</span>
        </div>
      )}
    </motion.div>
  );
};
