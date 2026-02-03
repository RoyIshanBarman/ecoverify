import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { 
  UserPlus, 
  BookOpen, 
  Brain, 
  CheckCircle2,
  Send,
  Eye,
  LucideIcon
} from "lucide-react";

interface StepProps {
  icon: LucideIcon;
  title: string;
  description: string;
  step: number;
  isLeft: boolean;
}

const Step = ({ icon: Icon, title, description, step, isLeft }: StepProps) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.8, delay: step * 0.1, ease: [0.21, 0.47, 0.32, 0.98] }}
      className={`flex items-center gap-8 ${isLeft ? "flex-row" : "flex-row-reverse"}`}
    >
      {/* Content */}
      <div className={`flex-1 ${isLeft ? "text-right" : "text-left"}`}>
        <span className="text-6xl font-display font-black text-primary/10 block mb-2">
          {String(step).padStart(2, "0")}
        </span>
        <h3 className="font-display text-xl font-bold mb-2">{title}</h3>
        <p className="text-muted-foreground">{description}</p>
      </div>

      {/* Icon node */}
      <div className="relative flex-shrink-0">
        <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary to-eco-moss flex items-center justify-center shadow-xl shadow-primary/20">
          <Icon size={32} className="text-primary-foreground" />
        </div>
        {/* Connector dot */}
        <div className="absolute top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-eco-amber border-4 border-background"
          style={{ [isLeft ? "right" : "left"]: "-2rem" }}
        />
      </div>

      {/* Spacer for opposite side */}
      <div className="flex-1 hidden lg:block" />
    </motion.div>
  );
};

const steps = [
  {
    icon: UserPlus,
    title: "Student Enrollment",
    description: "Students enroll in courses through the digital portal with instant verification",
  },
  {
    icon: BookOpen,
    title: "Question Bank Creation",
    description: "Teachers create comprehensive, tagged question banks for their subjects",
  },
  {
    icon: Brain,
    title: "AI Generation",
    description: "Admin uses AI agents to generate papers, timetables, and seating plans",
  },
  {
    icon: Send,
    title: "Submit for Review",
    description: "All generated content is submitted for executive approval",
  },
  {
    icon: CheckCircle2,
    title: "Executive Approval",
    description: "Chief Executive reviews, approves, or requests changes with comments",
  },
  {
    icon: Eye,
    title: "Publish to Students",
    description: "Approved content is published instantly to the student portal",
  },
];

export const WorkflowSection = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section id="workflow" className="py-32 bg-secondary/20 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-primary/5 to-transparent" />
      
      <div className="container mx-auto px-4">
        {/* Section header */}
        <div ref={sectionRef} className="max-w-3xl mb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <span className="text-[12rem] font-display font-black text-primary/5 leading-none block -mb-16 select-none">
              03
            </span>
            <span className="inline-block px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-primary border-l-2 border-primary mb-6">
              Workflow
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-black leading-[1.1] mb-6">
              End-to-End Digital
              <span className="text-primary block">Examination Flow</span>
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              A streamlined six-step process that transforms how your institution handles examinations, 
              from enrollment to results publication.
            </p>
          </motion.div>
        </div>

        {/* Timeline */}
        <div className="relative max-w-4xl mx-auto">
          {/* Static gradient line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-eco-leaf to-eco-amber -translate-x-1/2 hidden lg:block" />

          {/* Steps */}
          <div className="space-y-16 lg:space-y-24">
            {steps.map((step, index) => (
              <Step
                key={step.title}
                {...step}
                step={index + 1}
                isLeft={index % 2 === 0}
              />
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mt-20 pt-16 border-t border-border/50"
        >
          <p className="text-muted-foreground mb-4">
            Ready to transform your examination process?
          </p>
          <a 
            href="/login" 
            className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-4 transition-all"
          >
            Get started today
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </motion.div>
      </div>
    </section>
  );
};
