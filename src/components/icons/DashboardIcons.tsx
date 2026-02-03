import { cn } from "@/lib/utils";

interface IconProps {
  className?: string;
  size?: number;
}

// AI Brain icon with neural network aesthetic
export const AIBrainIcon = ({ className, size = 24 }: IconProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    className={cn("", className)}
  >
    <defs>
      <linearGradient id="brainGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="hsl(var(--eco-leaf))" />
        <stop offset="100%" stopColor="hsl(var(--eco-forest))" />
      </linearGradient>
    </defs>
    <path
      d="M12 3C9.5 3 7.5 4.5 7 6.5C5.5 6.8 4 8.5 4 10.5C4 12.5 5 14 6.5 14.5C6.2 15.5 6.5 17 8 18C9.5 19 11 19 12 18.5C13 19 14.5 19 16 18C17.5 17 17.8 15.5 17.5 14.5C19 14 20 12.5 20 10.5C20 8.5 18.5 6.8 17 6.5C16.5 4.5 14.5 3 12 3Z"
      stroke="url(#brainGrad)"
      strokeWidth="1.5"
      fill="url(#brainGrad)"
      fillOpacity="0.15"
    />
    <circle cx="9" cy="9" r="1.5" fill="url(#brainGrad)" />
    <circle cx="15" cy="9" r="1.5" fill="url(#brainGrad)" />
    <circle cx="12" cy="13" r="1.5" fill="url(#brainGrad)" />
    <path d="M9 9L12 13M15 9L12 13" stroke="url(#brainGrad)" strokeWidth="1" opacity="0.6" />
    <path d="M9 9L7 12M15 9L17 12" stroke="url(#brainGrad)" strokeWidth="0.75" opacity="0.4" />
  </svg>
);

// Document/Paper icon with elegant folded corner
export const DocumentIcon = ({ className, size = 24 }: IconProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    className={cn("", className)}
  >
    <defs>
      <linearGradient id="docGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="hsl(var(--primary))" />
        <stop offset="100%" stopColor="hsl(var(--eco-forest))" />
      </linearGradient>
    </defs>
    <path
      d="M6 3C5.44772 3 5 3.44772 5 4V20C5 20.5523 5.44772 21 6 21H18C18.5523 21 19 20.5523 19 20V8L14 3H6Z"
      stroke="url(#docGrad)"
      strokeWidth="1.5"
      fill="url(#docGrad)"
      fillOpacity="0.1"
    />
    <path
      d="M14 3V7C14 7.55228 14.4477 8 15 8H19"
      stroke="url(#docGrad)"
      strokeWidth="1.5"
      fill="url(#docGrad)"
      fillOpacity="0.2"
    />
    <path d="M8 12H16M8 16H13" stroke="url(#docGrad)" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

// Calendar with organic feel
export const CalendarIcon = ({ className, size = 24 }: IconProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    className={cn("", className)}
  >
    <defs>
      <linearGradient id="calGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="hsl(var(--eco-amber))" />
        <stop offset="100%" stopColor="hsl(var(--eco-earth))" />
      </linearGradient>
    </defs>
    <rect
      x="3"
      y="5"
      width="18"
      height="16"
      rx="2.5"
      stroke="url(#calGrad)"
      strokeWidth="1.5"
      fill="url(#calGrad)"
      fillOpacity="0.1"
    />
    <path d="M3 10H21" stroke="url(#calGrad)" strokeWidth="1.5" />
    <path d="M8 3V6M16 3V6" stroke="url(#calGrad)" strokeWidth="1.5" strokeLinecap="round" />
    <circle cx="8" cy="14" r="1.5" fill="url(#calGrad)" />
    <circle cx="12" cy="14" r="1.5" fill="url(#calGrad)" opacity="0.6" />
    <circle cx="16" cy="14" r="1.5" fill="url(#calGrad)" opacity="0.3" />
  </svg>
);

// Seating/Map Pin with location aesthetic  
export const SeatingIcon = ({ className, size = 24 }: IconProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    className={cn("", className)}
  >
    <defs>
      <linearGradient id="seatGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="hsl(var(--eco-moss))" />
        <stop offset="100%" stopColor="hsl(var(--eco-forest))" />
      </linearGradient>
    </defs>
    <path
      d="M12 2C8.13 2 5 5.13 5 9C5 13.17 9.42 18.92 11.24 21.11C11.64 21.59 12.37 21.59 12.77 21.11C14.58 18.92 19 13.17 19 9C19 5.13 15.87 2 12 2Z"
      stroke="url(#seatGrad)"
      strokeWidth="1.5"
      fill="url(#seatGrad)"
      fillOpacity="0.15"
    />
    <rect x="9" y="7" width="2" height="2" rx="0.5" fill="url(#seatGrad)" />
    <rect x="13" y="7" width="2" height="2" rx="0.5" fill="url(#seatGrad)" />
    <rect x="9" y="11" width="2" height="2" rx="0.5" fill="url(#seatGrad)" opacity="0.6" />
    <rect x="13" y="11" width="2" height="2" rx="0.5" fill="url(#seatGrad)" opacity="0.6" />
  </svg>
);

// Users/Students icon with elegant figures
export const UsersIcon = ({ className, size = 24 }: IconProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    className={cn("", className)}
  >
    <defs>
      <linearGradient id="usersGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="hsl(var(--eco-leaf))" />
        <stop offset="100%" stopColor="hsl(var(--eco-moss))" />
      </linearGradient>
    </defs>
    <circle cx="9" cy="7" r="3" stroke="url(#usersGrad)" strokeWidth="1.5" fill="url(#usersGrad)" fillOpacity="0.2" />
    <path
      d="M3 19C3 15.6863 5.68629 13 9 13C12.3137 13 15 15.6863 15 19"
      stroke="url(#usersGrad)"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    <circle cx="17" cy="8" r="2.5" stroke="url(#usersGrad)" strokeWidth="1.5" fill="url(#usersGrad)" fillOpacity="0.15" opacity="0.7" />
    <path
      d="M17 13C19.2091 13 21 14.7909 21 17"
      stroke="url(#usersGrad)"
      strokeWidth="1.5"
      strokeLinecap="round"
      opacity="0.7"
    />
  </svg>
);

// Book/Course icon with pages
export const CourseIcon = ({ className, size = 24 }: IconProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    className={cn("", className)}
  >
    <defs>
      <linearGradient id="courseGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="hsl(var(--eco-moss))" />
        <stop offset="100%" stopColor="hsl(var(--eco-leaf))" />
      </linearGradient>
    </defs>
    <path
      d="M4 19.5C4 18.12 5.12 17 6.5 17H20"
      stroke="url(#courseGrad)"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    <path
      d="M6.5 2H20V22H6.5C5.12 22 4 20.88 4 19.5V4.5C4 3.12 5.12 2 6.5 2Z"
      stroke="url(#courseGrad)"
      strokeWidth="1.5"
      fill="url(#courseGrad)"
      fillOpacity="0.1"
    />
    <path d="M8 6H16M8 10H14M8 14H12" stroke="url(#courseGrad)" strokeWidth="1.25" strokeLinecap="round" opacity="0.7" />
  </svg>
);

// Database/Question Bank icon
export const QuestionBankIcon = ({ className, size = 24 }: IconProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    className={cn("", className)}
  >
    <defs>
      <linearGradient id="bankGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="hsl(var(--eco-moss))" />
        <stop offset="100%" stopColor="hsl(var(--eco-forest))" />
      </linearGradient>
    </defs>
    <ellipse cx="12" cy="6" rx="8" ry="3" stroke="url(#bankGrad)" strokeWidth="1.5" fill="url(#bankGrad)" fillOpacity="0.2" />
    <path d="M4 6V12C4 13.66 7.58 15 12 15C16.42 15 20 13.66 20 12V6" stroke="url(#bankGrad)" strokeWidth="1.5" />
    <path d="M4 12V18C4 19.66 7.58 21 12 21C16.42 21 20 19.66 20 18V12" stroke="url(#bankGrad)" strokeWidth="1.5" />
    <text x="10" y="13" fontSize="6" fill="url(#bankGrad)" fontWeight="bold">?</text>
  </svg>
);

// Analytics/Chart icon
export const AnalyticsIcon = ({ className, size = 24 }: IconProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    className={cn("", className)}
  >
    <defs>
      <linearGradient id="chartGrad" x1="0%" y1="100%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="hsl(var(--eco-amber))" />
        <stop offset="100%" stopColor="hsl(var(--eco-leaf))" />
      </linearGradient>
    </defs>
    <rect x="3" y="14" width="4" height="7" rx="1" fill="url(#chartGrad)" fillOpacity="0.5" />
    <rect x="10" y="10" width="4" height="11" rx="1" fill="url(#chartGrad)" fillOpacity="0.7" />
    <rect x="17" y="6" width="4" height="15" rx="1" fill="url(#chartGrad)" />
    <path d="M3 4L9 8L14 5L21 2" stroke="url(#chartGrad)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="21" cy="2" r="1.5" fill="url(#chartGrad)" />
  </svg>
);

// Sparkles/AI magic icon
export const AISparklesIcon = ({ className, size = 24 }: IconProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    className={cn("", className)}
  >
    <defs>
      <linearGradient id="sparkGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="hsl(var(--eco-amber))" />
        <stop offset="50%" stopColor="hsl(var(--eco-leaf))" />
        <stop offset="100%" stopColor="hsl(var(--primary))" />
      </linearGradient>
    </defs>
    <path
      d="M12 2L13.09 8.26L19 9L13.09 10.74L12 17L10.91 10.74L5 9L10.91 8.26L12 2Z"
      fill="url(#sparkGrad)"
      stroke="url(#sparkGrad)"
      strokeWidth="0.5"
    />
    <path
      d="M19 14L19.54 17.46L23 18L19.54 18.54L19 22L18.46 18.54L15 18L18.46 17.46L19 14Z"
      fill="url(#sparkGrad)"
      opacity="0.7"
    />
    <path
      d="M5 14L5.36 16.64L8 17L5.36 17.36L5 20L4.64 17.36L2 17L4.64 16.64L5 14Z"
      fill="url(#sparkGrad)"
      opacity="0.5"
    />
  </svg>
);

// Send/Submit icon with motion trail
export const SubmitIcon = ({ className, size = 24 }: IconProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    className={cn("", className)}
  >
    <defs>
      <linearGradient id="sendGrad" x1="0%" y1="50%" x2="100%" y2="50%">
        <stop offset="0%" stopColor="hsl(var(--primary))" />
        <stop offset="100%" stopColor="hsl(var(--eco-leaf))" />
      </linearGradient>
    </defs>
    <path
      d="M22 2L11 13"
      stroke="url(#sendGrad)"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    <path
      d="M22 2L15 22L11 13L2 9L22 2Z"
      stroke="url(#sendGrad)"
      strokeWidth="1.5"
      fill="url(#sendGrad)"
      fillOpacity="0.15"
      strokeLinejoin="round"
    />
    <path d="M4 7L8 9" stroke="url(#sendGrad)" strokeWidth="1" opacity="0.4" strokeLinecap="round" />
    <path d="M6 4L9 8" stroke="url(#sendGrad)" strokeWidth="1" opacity="0.3" strokeLinecap="round" />
  </svg>
);

// Check/Approve icon with elegant styling
export const ApproveIcon = ({ className, size = 24 }: IconProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    className={cn("", className)}
  >
    <defs>
      <linearGradient id="approveGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="hsl(var(--eco-leaf))" />
        <stop offset="100%" stopColor="hsl(var(--eco-forest))" />
      </linearGradient>
    </defs>
    <circle cx="12" cy="12" r="9" stroke="url(#approveGrad)" strokeWidth="1.5" fill="url(#approveGrad)" fillOpacity="0.15" />
    <path d="M8 12L11 15L16 9" stroke="url(#approveGrad)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

// Clock/Pending icon
export const PendingIcon = ({ className, size = 24 }: IconProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    className={cn("", className)}
  >
    <defs>
      <linearGradient id="pendingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="hsl(var(--eco-amber))" />
        <stop offset="100%" stopColor="hsl(var(--eco-earth))" />
      </linearGradient>
    </defs>
    <circle cx="12" cy="12" r="9" stroke="url(#pendingGrad)" strokeWidth="1.5" fill="url(#pendingGrad)" fillOpacity="0.12" />
    <path d="M12 6V12L16 14" stroke="url(#pendingGrad)" strokeWidth="2" strokeLinecap="round" />
    <circle cx="12" cy="12" r="2" fill="url(#pendingGrad)" fillOpacity="0.3" />
  </svg>
);

// Message/Revision icon
export const RevisionIcon = ({ className, size = 24 }: IconProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    className={cn("", className)}
  >
    <defs>
      <linearGradient id="revisionGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="hsl(var(--eco-amber))" />
        <stop offset="100%" stopColor="hsl(var(--eco-moss))" />
      </linearGradient>
    </defs>
    <path
      d="M21 11.5C21 16.75 16.75 21 11.5 21C9.5 21 7.66 20.37 6.13 19.3L3 21L4.3 17.13C3.37 15.66 2.85 13.95 3.05 12.12C3.5 7.5 7.5 4 12 4C16.42 4 20.22 7.22 21 11.5Z"
      stroke="url(#revisionGrad)"
      strokeWidth="1.5"
      fill="url(#revisionGrad)"
      fillOpacity="0.12"
    />
    <path d="M8 10H16M8 14H13" stroke="url(#revisionGrad)" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

// Reject/X icon
export const RejectIcon = ({ className, size = 24 }: IconProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    className={cn("", className)}
  >
    <defs>
      <linearGradient id="rejectGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="hsl(var(--destructive))" />
        <stop offset="100%" stopColor="#b91c1c" />
      </linearGradient>
    </defs>
    <circle cx="12" cy="12" r="9" stroke="url(#rejectGrad)" strokeWidth="1.5" fill="url(#rejectGrad)" fillOpacity="0.12" />
    <path d="M15 9L9 15M9 9L15 15" stroke="url(#rejectGrad)" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

// Dashboard/Grid icon
export const DashboardIcon = ({ className, size = 24 }: IconProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    className={cn("", className)}
  >
    <defs>
      <linearGradient id="dashGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="hsl(var(--primary))" />
        <stop offset="100%" stopColor="hsl(var(--eco-leaf))" />
      </linearGradient>
    </defs>
    <rect x="3" y="3" width="7" height="7" rx="2" fill="url(#dashGrad)" />
    <rect x="14" y="3" width="7" height="7" rx="2" stroke="url(#dashGrad)" strokeWidth="1.5" fill="url(#dashGrad)" fillOpacity="0.3" />
    <rect x="3" y="14" width="7" height="7" rx="2" stroke="url(#dashGrad)" strokeWidth="1.5" fill="url(#dashGrad)" fillOpacity="0.3" />
    <rect x="14" y="14" width="7" height="7" rx="2" stroke="url(#dashGrad)" strokeWidth="1.5" fill="url(#dashGrad)" fillOpacity="0.5" />
  </svg>
);

// Bell/Notification icon
export const NotificationIcon = ({ className, size = 24 }: IconProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    className={cn("", className)}
  >
    <defs>
      <linearGradient id="bellGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="hsl(var(--eco-amber))" />
        <stop offset="100%" stopColor="hsl(var(--eco-leaf))" />
      </linearGradient>
    </defs>
    <path
      d="M18 8C18 6.4 17.36 4.88 16.24 3.76C15.12 2.64 13.6 2 12 2C10.4 2 8.88 2.64 7.76 3.76C6.64 4.88 6 6.4 6 8C6 15 3 17 3 17H21C21 17 18 15 18 8Z"
      stroke="url(#bellGrad)"
      strokeWidth="1.5"
      fill="url(#bellGrad)"
      fillOpacity="0.15"
    />
    <path d="M13.73 21C13.55 21.3 13.29 21.55 12.99 21.72C12.68 21.89 12.34 21.98 12 21.98C11.66 21.98 11.32 21.89 11.01 21.72C10.71 21.55 10.45 21.3 10.27 21" stroke="url(#bellGrad)" strokeWidth="1.5" strokeLinecap="round" />
    <circle cx="17" cy="5" r="3" fill="hsl(var(--eco-amber))" />
  </svg>
);

// Trending/Growth icon
export const GrowthIcon = ({ className, size = 24 }: IconProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    className={cn("", className)}
  >
    <defs>
      <linearGradient id="growthGrad" x1="0%" y1="100%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="hsl(var(--eco-moss))" />
        <stop offset="100%" stopColor="hsl(var(--eco-leaf))" />
      </linearGradient>
    </defs>
    <path
      d="M3 17L9 11L13 15L21 7"
      stroke="url(#growthGrad)"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path d="M17 7H21V11" stroke="url(#growthGrad)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M3 20H21" stroke="url(#growthGrad)" strokeWidth="1.5" strokeLinecap="round" opacity="0.4" />
  </svg>
);

// Tag/Label icon
export const TagIcon = ({ className, size = 24 }: IconProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    className={cn("", className)}
  >
    <defs>
      <linearGradient id="tagGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="hsl(var(--eco-amber))" />
        <stop offset="100%" stopColor="hsl(var(--eco-earth))" />
      </linearGradient>
    </defs>
    <path
      d="M20.59 13.41L13.42 20.58C13.04 20.96 12.53 21.17 12 21.17C11.47 21.17 10.96 20.96 10.59 20.59L2 12V2H12L20.59 10.59C20.96 10.96 21.17 11.47 21.17 12C21.17 12.53 20.96 13.04 20.59 13.41Z"
      stroke="url(#tagGrad)"
      strokeWidth="1.5"
      fill="url(#tagGrad)"
      fillOpacity="0.12"
    />
    <circle cx="7" cy="7" r="2" fill="url(#tagGrad)" />
  </svg>
);

// Question icon for file questions
export const QuestionIcon = ({ className, size = 24 }: IconProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    className={cn("", className)}
  >
    <defs>
      <linearGradient id="questionGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="hsl(var(--eco-leaf))" />
        <stop offset="100%" stopColor="hsl(var(--eco-moss))" />
      </linearGradient>
    </defs>
    <path
      d="M6 3C5.44772 3 5 3.44772 5 4V20C5 20.5523 5.44772 21 6 21H18C18.5523 21 19 20.5523 19 20V8L14 3H6Z"
      stroke="url(#questionGrad)"
      strokeWidth="1.5"
      fill="url(#questionGrad)"
      fillOpacity="0.1"
    />
    <path d="M14 3V7C14 7.55228 14.4477 8 15 8H19" stroke="url(#questionGrad)" strokeWidth="1.5" />
    <text x="10" y="16" fontSize="8" fill="url(#questionGrad)" fontWeight="bold">?</text>
  </svg>
);
