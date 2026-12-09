"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Brain, User, Target, Map, FileText, Settings, LogOut, MessageSquare, Code, Briefcase, BookOpen, TrendingUp } from "lucide-react";
import { signOut } from "next-auth/react";

const navGroups = [
  {
    title: "Career Planning",
    items: [
      { name: "My Digital Twin", href: "/dashboard", icon: User },
      { name: "Career Match", href: "/dashboard/career-match", icon: Target },
      { name: "Skill Gap", href: "/dashboard/skill-gap", icon: Brain },
      { name: "Learning Roadmap", href: "/dashboard/roadmap", icon: Map },
      { name: "Resume Analyzer", href: "/dashboard/resume", icon: FileText },
      { name: "AI Advisor", href: "/dashboard/advisor", icon: MessageSquare },
      { name: "Edit Profile", href: "/dashboard/profile", icon: Settings },
    ]
  },
  {
    title: "Learning Hub",
    items: [
      { name: "Coding Problems", href: "/dashboard/problems", icon: Code },
      { name: "Real-World Projects", href: "/dashboard/projects", icon: Briefcase },
      { name: "Technical Lessons", href: "/dashboard/lessons", icon: BookOpen },
      { name: "My Progress", href: "/dashboard/progress", icon: TrendingUp },
    ]
  }
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="flex h-screen bg-slate-950 text-slate-50 overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 border-r border-slate-800 flex flex-col">
        <div className="h-16 flex items-center px-6 border-b border-slate-800">
          <Brain className="h-6 w-6 text-indigo-500 mr-2" />
          <span className="font-bold text-lg text-white">CareerTwin</span>
        </div>
        <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`flex items-center px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-indigo-900/50 text-indigo-400 border border-indigo-500/20"
                    : "text-slate-400 hover:text-white hover:bg-slate-800"
                }`}
              >
                <item.icon className={`h-5 w-5 mr-3 ${isActive ? "text-indigo-400" : "text-slate-500"}`} />
                {item.name}
              </Link>
            );
          })}
        </nav>
        <div className="p-4 border-t border-slate-800">
          <button
            onClick={() => signOut({ callbackUrl: "/" })}
            className="flex items-center w-full px-3 py-2 text-sm font-medium text-slate-400 rounded-lg hover:text-red-400 hover:bg-slate-800 transition-colors"
          >
            <LogOut className="h-5 w-5 mr-3 text-slate-500 group-hover:text-red-400" />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        <header className="h-16 bg-slate-900 border-b border-slate-800 flex items-center justify-between px-6">
          <h2 className="text-xl font-semibold text-white">
            {navItems.find((item) => item.href === pathname)?.name || "Dashboard"}
          </h2>
          <div className="flex items-center space-x-4">
            <div className="h-8 w-8 rounded-full bg-indigo-600 flex items-center justify-center text-sm font-bold text-white shadow-sm">
              S
            </div>
          </div>
        </header>
        <div className="flex-1 overflow-auto p-6 bg-slate-950">
          {children}
        </div>
      </main>
    </div>
  );
}
