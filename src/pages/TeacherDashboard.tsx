import { DashboardLayout } from "@/components/DashboardLayout";
import { motion } from "framer-motion";
import {
  LayoutDashboard,
  Plus,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  QuestionBankIcon,
  QuestionIcon,
  AnalyticsIcon,
  TagIcon,
  CourseIcon,
} from "@/components/icons/DashboardIcons";

const navItems = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/teacher" },
  { icon: LayoutDashboard, label: "Question Banks", href: "/teacher/banks" },
  { icon: LayoutDashboard, label: "My Questions", href: "/teacher/questions" },
  { icon: LayoutDashboard, label: "Analytics", href: "/teacher/analytics" },
];

const questionBanks = [
  { subject: "Data Structures", questions: 45, lastUpdated: "2 days ago", difficulty: { easy: 15, medium: 20, hard: 10 } },
  { subject: "Database Systems", questions: 38, lastUpdated: "5 days ago", difficulty: { easy: 12, medium: 18, hard: 8 } },
  { subject: "Computer Networks", questions: 52, lastUpdated: "1 day ago", difficulty: { easy: 18, medium: 22, hard: 12 } },
];

const recentQuestions = [
  { text: "Explain the time complexity of QuickSort...", subject: "Data Structures", marks: 10, difficulty: "Hard" },
  { text: "What is normalization in databases?", subject: "Database Systems", marks: 5, difficulty: "Medium" },
  { text: "Describe the TCP three-way handshake...", subject: "Computer Networks", marks: 8, difficulty: "Medium" },
];

const TeacherDashboard = () => {
  return (
    <DashboardLayout
      title="Teacher Dashboard"
      subtitle="Manage your question banks and create questions"
      navItems={navItems}
      accentColor="bg-eco-moss"
    >
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {[
          { Icon: QuestionBankIcon, label: "Question Banks", value: "3", color: "bg-eco-moss" },
          { Icon: QuestionIcon, label: "Total Questions", value: "135", color: "bg-eco-leaf" },
          { Icon: TagIcon, label: "Subjects", value: "3", color: "bg-eco-amber" },
          { Icon: AnalyticsIcon, label: "Avg. Difficulty", value: "Med", color: "bg-primary" },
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

      {/* Question Banks */}
      <Card className="eco-card mb-6 overflow-hidden">
        <CardHeader className="flex flex-row items-center justify-between border-b border-border/50">
          <CardTitle className="font-display flex items-center gap-3">
            <QuestionBankIcon size={22} />
            <span>Question Banks</span>
          </CardTitle>
          <Button className="btn-eco-primary" size="sm">
            <Plus size={16} className="mr-1" />
            New Bank
          </Button>
        </CardHeader>
        <CardContent className="p-6">
          <div className="grid md:grid-cols-3 gap-6">
            {questionBanks.map((bank, i) => (
              <motion.div
                key={bank.subject}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="relative p-5 rounded-2xl bg-gradient-to-br from-secondary/50 to-secondary/20 hover:from-secondary/70 hover:to-secondary/40 transition-all duration-300 cursor-pointer group"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="font-semibold text-lg">{bank.subject}</h3>
                    <p className="text-sm text-muted-foreground">{bank.questions} questions</p>
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-eco-moss/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <CourseIcon size={20} />
                  </div>
                </div>
                <div className="flex gap-2 mb-3 flex-wrap">
                  <Badge variant="secondary" className="text-xs bg-eco-leaf/10 text-eco-forest border-0">
                    Easy: {bank.difficulty.easy}
                  </Badge>
                  <Badge variant="secondary" className="text-xs bg-eco-amber/10 text-eco-earth border-0">
                    Med: {bank.difficulty.medium}
                  </Badge>
                  <Badge variant="secondary" className="text-xs bg-destructive/10 text-destructive border-0">
                    Hard: {bank.difficulty.hard}
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground">Updated {bank.lastUpdated}</p>
              </motion.div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Recent Questions */}
      <Card className="eco-card">
        <CardHeader className="flex flex-row items-center justify-between border-b border-border/50">
          <CardTitle className="font-display flex items-center gap-3">
            <QuestionIcon size={22} />
            <span>Recently Added Questions</span>
          </CardTitle>
          <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">View All</Button>
        </CardHeader>
        <CardContent className="p-6">
          <div className="space-y-3">
            {recentQuestions.map((q, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center justify-between p-4 rounded-xl bg-secondary/30 hover:bg-secondary/50 transition-colors"
              >
                <div className="flex-1 min-w-0">
                  <p className="font-medium truncate">{q.text}</p>
                  <p className="text-sm text-muted-foreground">{q.subject}</p>
                </div>
                <div className="flex items-center gap-3 ml-4">
                  <Badge variant={q.difficulty === "Hard" ? "destructive" : "secondary"} className="border-0">
                    {q.difficulty}
                  </Badge>
                  <span className="text-sm font-semibold text-muted-foreground">{q.marks} marks</span>
                </div>
              </motion.div>
            ))}
          </div>
        </CardContent>
      </Card>
    </DashboardLayout>
  );
};

export default TeacherDashboard;
