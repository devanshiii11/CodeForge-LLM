import DashboardLayout from "@/components/dashboard/DashboardLayout";
import { Link } from "react-router-dom";
import { Plus, FolderOpen, Clock, Zap, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";

const stats = [
  { label: "Total Projects", value: "12", icon: FolderOpen, trend: "+3 this month" },
  { label: "Hours Saved", value: "48", icon: Clock, trend: "Using AI" },
  { label: "Lines Generated", value: "15.2K", icon: Zap, trend: "+2.1K this week" },
];

const recentProjects = [
  { name: "E-commerce Dashboard", tech: "React, TypeScript", updatedAt: "2 hours ago" },
  { name: "Portfolio Website", tech: "React, Tailwind", updatedAt: "Yesterday" },
  { name: "Blog Platform", tech: "React, Supabase", updatedAt: "3 days ago" },
];

const Dashboard = () => {
  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Welcome section */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold mb-1">Welcome back! 👋</h2>
            <p className="text-muted-foreground">Ready to build something amazing today?</p>
          </div>
          <Button asChild className="btn-glow">
            <Link to="/dashboard/create">
              <Plus className="w-4 h-4 mr-2" />
              New Project
            </Link>
          </Button>
        </div>

        {/* Stats grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {stats.map((stat) => (
            <div key={stat.label} className="card-interactive">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-muted-foreground text-sm mb-1">{stat.label}</p>
                  <p className="text-3xl font-bold">{stat.value}</p>
                </div>
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <stat.icon className="w-5 h-5 text-primary" />
                </div>
              </div>
              <div className="flex items-center gap-1 mt-3 text-sm text-muted-foreground">
                <TrendingUp className="w-4 h-4 text-primary" />
                {stat.trend}
              </div>
            </div>
          ))}
        </div>

        {/* Recent projects */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Recent Projects</h3>
            <Link to="/dashboard/projects" className="text-sm text-primary hover:underline">
              View all
            </Link>
          </div>

          <div className="space-y-3">
            {recentProjects.map((project) => (
              <div 
                key={project.name} 
                className="flex items-center justify-between p-4 rounded-xl glass hover:border-primary/30 transition-all duration-200 cursor-pointer"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg gradient-primary flex items-center justify-center">
                    <FolderOpen className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="font-medium">{project.name}</p>
                    <p className="text-sm text-muted-foreground">{project.tech}</p>
                  </div>
                </div>
                <span className="text-sm text-muted-foreground">{project.updatedAt}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Quick actions */}
        <div className="glass rounded-2xl p-6">
          <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
          <div className="grid md:grid-cols-3 gap-4">
            <Button asChild variant="outline" className="h-auto py-4 justify-start bg-surface border-border hover:border-primary/50">
              <Link to="/dashboard/create" className="flex flex-col items-start">
                <span className="font-medium">Create Landing Page</span>
                <span className="text-xs text-muted-foreground">Quick start template</span>
              </Link>
            </Button>
            <Button asChild variant="outline" className="h-auto py-4 justify-start bg-surface border-border hover:border-primary/50">
              <Link to="/dashboard/create" className="flex flex-col items-start">
                <span className="font-medium">Build Dashboard</span>
                <span className="text-xs text-muted-foreground">Admin panel template</span>
              </Link>
            </Button>
            <Button asChild variant="outline" className="h-auto py-4 justify-start bg-surface border-border hover:border-primary/50">
              <Link to="/dashboard/create" className="flex flex-col items-start">
                <span className="font-medium">Full-Stack App</span>
                <span className="text-xs text-muted-foreground">Complete application</span>
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;
