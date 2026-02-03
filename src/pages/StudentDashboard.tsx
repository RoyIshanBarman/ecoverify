import { DashboardLayout } from "@/components/DashboardLayout";
import { motion } from "framer-motion";
import {
  LayoutDashboard,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  CourseIcon,
  CalendarIcon,
  SeatingIcon,
  NotificationIcon,
  DocumentIcon,
  PendingIcon,
} from "@/components/icons/DashboardIcons";

const navItems = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/student" },
  { icon: LayoutDashboard, label: "My Courses", href: "/student/courses" },
  { icon: LayoutDashboard, label: "Exam Timetable", href: "/student/timetable" },
  { icon: LayoutDashboard, label: "Seating", href: "/student/seating" },
  { icon: LayoutDashboard, label: "Notifications", href: "/student/notifications" },
];

const enrolledCourses = [
  { code: "CS301", name: "Data Structures", credits: 4 },
  { code: "CS302", name: "Database Systems", credits: 3 },
  { code: "CS303", name: "Computer Networks", credits: 3 },
  { code: "MA201", name: "Discrete Mathematics", credits: 4 },
];

const upcomingExams = [
  { course: "CS301", date: "Feb 15, 2024", time: "09:00 AM", room: "Hall A" },
  { course: "CS302", date: "Feb 17, 2024", time: "02:00 PM", room: "Hall B" },
];

const StudentDashboard = () => {
  return (
    <DashboardLayout
      title="Student Dashboard"
      subtitle="View your courses, exams, and seating arrangements"
      navItems={navItems}
      accentColor="bg-eco-leaf"
    >
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {[
          { Icon: CourseIcon, label: "Enrolled Courses", value: "4", color: "bg-eco-leaf" },
          { Icon: CalendarIcon, label: "Upcoming Exams", value: "2", color: "bg-eco-amber" },
          { Icon: DocumentIcon, label: "Completed Exams", value: "6", color: "bg-eco-moss" },
          { Icon: PendingIcon, label: "Days to Next Exam", value: "5", color: "bg-primary" },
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

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Enrolled Courses */}
        <Card className="eco-card overflow-hidden">
          <CardHeader className="border-b border-border/50">
            <CardTitle className="font-display flex items-center gap-3">
              <CourseIcon size={22} />
              <span>Enrolled Courses</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="space-y-3">
              {enrolledCourses.map((course, i) => (
                <motion.div
                  key={course.code}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center justify-between p-4 rounded-xl bg-secondary/30 hover:bg-secondary/50 transition-colors group"
                >
                  <div>
                    <p className="font-semibold">{course.name}</p>
                    <p className="text-sm text-muted-foreground">{course.code}</p>
                  </div>
                  <div className="text-right">
                    <span className="text-sm font-bold text-eco-forest bg-eco-leaf/10 px-3 py-1.5 rounded-lg">
                      {course.credits} Credits
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Upcoming Exams */}
        <Card className="eco-card overflow-hidden">
          <CardHeader className="border-b border-border/50">
            <CardTitle className="font-display flex items-center gap-3">
              <CalendarIcon size={22} />
              <span>Upcoming Examinations</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="space-y-3">
              {upcomingExams.map((exam, i) => (
                <motion.div
                  key={exam.course}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center justify-between p-4 rounded-xl bg-secondary/30 hover:bg-secondary/50 transition-colors group"
                >
                  <div>
                    <p className="font-semibold">{exam.course}</p>
                    <p className="text-sm text-muted-foreground">{exam.date} • {exam.time}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <SeatingIcon size={18} />
                    <span className="px-3 py-1.5 rounded-lg bg-eco-amber/10 text-eco-earth text-sm font-semibold">
                      {exam.room}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default StudentDashboard;
