import { DashboardLayout } from "@/components/DashboardLayout";
import { motion } from "framer-motion";
import {
  LayoutDashboard,
  BookOpen,
  Brain,
  Send,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  DashboardIcon,
  UsersIcon,
  CourseIcon,
  AIBrainIcon,
  DocumentIcon,
  CalendarIcon,
  SeatingIcon,
  SubmitIcon,
  AISparklesIcon,
} from "@/components/icons/DashboardIcons";

const navItems = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/admin" },
  { icon: LayoutDashboard, label: "Students", href: "/admin/students" },
  { icon: BookOpen, label: "Courses", href: "/admin/courses" },
  { icon: Brain, label: "AI Tools", href: "/admin/ai-tools" },
  { icon: LayoutDashboard, label: "Papers", href: "/admin/papers" },
  { icon: LayoutDashboard, label: "Timetables", href: "/admin/timetables" },
  { icon: LayoutDashboard, label: "Seating", href: "/admin/seating" },
  { icon: Send, label: "Submissions", href: "/admin/submissions" },
];

const aiTools = [
  { 
    Icon: DocumentIcon, 
    name: "Question Paper Generator", 
    description: "Generate balanced papers using AI and question banks",
    status: "Ready"
  },
  { 
    Icon: CalendarIcon, 
    name: "Timetable Generator", 
    description: "Create optimal exam schedules automatically",
    status: "Ready"
  },
  { 
    Icon: SeatingIcon, 
    name: "Seating Arrangement", 
    description: "Generate seating plans based on capacity",
    status: "Ready"
  },
];

const recentSubmissions = [
  { type: "Question Paper", subject: "CS301", status: "Pending", submittedAt: "2 hours ago" },
  { type: "Timetable", subject: "Semester 6", status: "Approved", submittedAt: "1 day ago" },
  { type: "Seating", subject: "Hall A", status: "Revision", submittedAt: "3 days ago" },
];

const AdminDashboard = () => {
  return (
    <DashboardLayout
      title="Admin Dashboard"
      subtitle="Manage examinations with AI-powered tools"
      navItems={navItems}
      accentColor="bg-primary"
    >
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {[
          { Icon: UsersIcon, label: "Total Students", value: "1,247", color: "bg-eco-leaf" },
          { Icon: CourseIcon, label: "Active Courses", value: "24", color: "bg-eco-moss" },
          { Icon: DocumentIcon, label: "Papers Generated", value: "18", color: "bg-primary" },
          { Icon: SubmitIcon, label: "Pending Approvals", value: "5", color: "bg-eco-amber" },
        ].map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className="eco-card group hover:shadow-eco-card transition-all duration-300">
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className={`w-14 h-14 rounded-2xl ${stat.color}/10 flex items-center justify-center group-hover:scale-105 transition-transform duration-300`}>
                    <stat.Icon size={28} />
                  </div>
                  <div>
                    <p className="text-muted-foreground text-sm font-medium">{stat.label}</p>
                    <p className="font-display text-3xl font-bold tracking-tight">{stat.value}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* AI Tools */}
      <Card className="eco-card mb-6 overflow-hidden">
        <CardHeader className="border-b border-border/50">
          <CardTitle className="font-display flex items-center gap-3">
            <AISparklesIcon size={24} />
            <span>AI Generation Tools</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="grid md:grid-cols-3 gap-6">
            {aiTools.map((tool, i) => (
              <motion.div
                key={tool.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="relative p-6 rounded-2xl border border-border/50 bg-gradient-to-br from-card to-secondary/30 hover:shadow-xl hover:shadow-primary/5 transition-all duration-500 cursor-pointer group overflow-hidden"
              >
                {/* Decorative background gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-eco-leaf/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="relative z-10">
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary/10 to-eco-leaf/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <tool.Icon size={28} />
                    </div>
                    <Badge variant="secondary" className="bg-eco-leaf/10 text-eco-forest border-0 font-medium">
                      {tool.status}
                    </Badge>
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{tool.name}</h3>
                  <p className="text-sm text-muted-foreground mb-5 leading-relaxed">{tool.description}</p>
                  <Button size="sm" className="w-full btn-eco-primary group/btn">
                    <AIBrainIcon size={18} className="mr-2 group-hover/btn:scale-110 transition-transform" />
                    Generate
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Recent Submissions */}
      <Card className="eco-card">
        <CardHeader className="flex flex-row items-center justify-between border-b border-border/50">
          <CardTitle className="font-display flex items-center gap-3">
            <SubmitIcon size={22} />
            <span>Recent Submissions</span>
          </CardTitle>
          <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">View All</Button>
        </CardHeader>
        <CardContent className="p-6">
          <div className="space-y-3">
            {recentSubmissions.map((sub, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center justify-between p-4 rounded-xl bg-secondary/30 hover:bg-secondary/50 transition-colors"
              >
                <div>
                  <p className="font-semibold">{sub.type}</p>
                  <p className="text-sm text-muted-foreground">{sub.subject} • {sub.submittedAt}</p>
                </div>
                <Badge 
                  variant={sub.status === "Approved" ? "default" : sub.status === "Revision" ? "destructive" : "secondary"}
                  className={sub.status === "Approved" ? "bg-eco-leaf border-0" : ""}
                >
                  {sub.status}
                </Badge>
              </motion.div>
            ))}
          </div>
        </CardContent>
      </Card>
    </DashboardLayout>
  );
};

export default AdminDashboard;
