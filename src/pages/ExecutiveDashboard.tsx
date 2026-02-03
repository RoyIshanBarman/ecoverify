import { DashboardLayout } from "@/components/DashboardLayout";
import { motion } from "framer-motion";
import {
  LayoutDashboard,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  UsersIcon,
  CourseIcon,
  DocumentIcon,
  CalendarIcon,
  SeatingIcon,
  ApproveIcon,
  PendingIcon,
  RevisionIcon,
  RejectIcon,
  GrowthIcon,
} from "@/components/icons/DashboardIcons";

const navItems = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/executive" },
  { icon: LayoutDashboard, label: "Enrollment", href: "/executive/enrollment" },
  { icon: LayoutDashboard, label: "Courses", href: "/executive/courses" },
  { icon: LayoutDashboard, label: "Question Papers", href: "/executive/papers" },
  { icon: LayoutDashboard, label: "Timetables", href: "/executive/timetables" },
  { icon: LayoutDashboard, label: "Seating Plans", href: "/executive/seating" },
];

const pendingApprovals = [
  { 
    type: "Question Paper", 
    subject: "CS301 - Data Structures", 
    submittedBy: "Dr. Smith",
    submittedAt: "2 hours ago",
    priority: "High"
  },
  { 
    type: "Timetable", 
    subject: "Semester 6 Schedule", 
    submittedBy: "Admin Team",
    submittedAt: "5 hours ago",
    priority: "Medium"
  },
  { 
    type: "Seating Plan", 
    subject: "Hall A - Feb Exams", 
    submittedBy: "Admin Team",
    submittedAt: "1 day ago",
    priority: "Low"
  },
];

const recentActivity = [
  { action: "Approved", item: "CS302 Question Paper", time: "Yesterday" },
  { action: "Rejected", item: "Hall B Seating", time: "2 days ago" },
  { action: "Revision", item: "MA201 Timetable", time: "3 days ago" },
];

const ExecutiveDashboard = () => {
  return (
    <DashboardLayout
      title="Chief Executive Dashboard"
      subtitle="Review and approve examination materials"
      navItems={navItems}
      accentColor="bg-eco-amber"
    >
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {[
          { Icon: PendingIcon, label: "Pending Approvals", value: "3", color: "bg-eco-amber" },
          { Icon: ApproveIcon, label: "Approved This Week", value: "12", color: "bg-eco-leaf" },
          { Icon: RevisionIcon, label: "Revision Requests", value: "2", color: "bg-eco-moss" },
          { Icon: GrowthIcon, label: "Approval Rate", value: "94%", color: "bg-primary" },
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

      {/* Pending Approvals */}
      <Card className="eco-card mb-6 overflow-hidden">
        <CardHeader className="border-b border-border/50">
          <CardTitle className="font-display flex items-center gap-3">
            <PendingIcon size={22} />
            <span>Pending Approvals</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="space-y-4">
            {pendingApprovals.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="p-6 rounded-2xl border border-border/50 bg-gradient-to-br from-card to-secondary/20 hover:shadow-lg transition-all duration-300"
              >
                <div className="flex items-start justify-between mb-5">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <Badge variant="secondary" className="border-0 bg-secondary">
                        {item.type}
                      </Badge>
                      <Badge 
                        variant={item.priority === "High" ? "destructive" : "secondary"}
                        className={`border-0 ${item.priority === "High" ? "" : item.priority === "Medium" ? "bg-eco-amber/20 text-eco-earth" : "bg-secondary"}`}
                      >
                        {item.priority}
                      </Badge>
                    </div>
                    <h3 className="font-semibold text-lg">{item.subject}</h3>
                    <p className="text-sm text-muted-foreground">
                      By {item.submittedBy} • {item.submittedAt}
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Button className="btn-eco-primary flex-1 group">
                    <ApproveIcon size={18} className="mr-2 group-hover:scale-110 transition-transform" />
                    Approve
                  </Button>
                  <Button variant="outline" className="flex-1 group hover:bg-eco-amber/10 hover:border-eco-amber/30">
                    <RevisionIcon size={18} className="mr-2 group-hover:scale-110 transition-transform" />
                    Request Revision
                  </Button>
                  <Button variant="outline" className="flex-1 group hover:bg-destructive/10 hover:border-destructive/30 hover:text-destructive">
                    <RejectIcon size={18} className="mr-2 group-hover:scale-110 transition-transform" />
                    Reject
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Recent Activity */}
      <Card className="eco-card">
        <CardHeader className="border-b border-border/50">
          <CardTitle className="font-display flex items-center gap-3">
            <GrowthIcon size={22} />
            <span>Recent Activity</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="space-y-3">
            {recentActivity.map((activity, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center gap-4 p-4 rounded-xl bg-secondary/30 hover:bg-secondary/50 transition-colors"
              >
                <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-card">
                  {activity.action === "Approved" ? <ApproveIcon size={24} /> :
                   activity.action === "Rejected" ? <RejectIcon size={24} /> :
                   <RevisionIcon size={24} />}
                </div>
                <div className="flex-1">
                  <p className="font-medium">
                    <span className={
                      activity.action === "Approved" ? "text-eco-forest" :
                      activity.action === "Rejected" ? "text-destructive" :
                      "text-eco-earth"
                    }>{activity.action}</span>
                    {" "}{activity.item}
                  </p>
                  <p className="text-sm text-muted-foreground">{activity.time}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </CardContent>
      </Card>
    </DashboardLayout>
  );
};

export default ExecutiveDashboard;
