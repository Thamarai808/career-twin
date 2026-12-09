import Link from "next/link";
import { Brain, User, Target, Map, FileText, MessageSquare, ArrowLeft } from "lucide-react";

export default function DemoPage() {
  // A completely static, unauthenticated version of the dashboard for demonstration
  return (
    <div className="flex h-screen bg-slate-950 text-slate-50 overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 border-r border-slate-800 flex flex-col hidden md:flex">
        <div className="h-16 flex items-center px-6 border-b border-slate-800">
          <Brain className="h-6 w-6 text-indigo-500 mr-2" />
          <span className="font-bold text-lg text-white">CareerTwin Demo</span>
        </div>
        <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
          {[
            { name: "My Digital Twin", icon: User, active: true },
            { name: "Career Match", icon: Target },
            { name: "Learning Roadmap", icon: Map },
            { name: "AI Advisor", icon: MessageSquare },
          ].map((item) => (
            <div
              key={item.name}
              className={`flex items-center px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                item.active
                  ? "bg-indigo-900/50 text-indigo-400 border border-indigo-500/20"
                  : "text-slate-400 hover:text-white hover:bg-slate-800 cursor-not-allowed opacity-70"
              }`}
            >
              <item.icon className={`h-5 w-5 mr-3 ${item.active ? "text-indigo-400" : "text-slate-500"}`} />
              {item.name}
              {!item.active && <span className="ml-auto text-[10px] bg-slate-800 px-2 py-0.5 rounded-full">Pro</span>}
            </div>
          ))}
        </nav>
        <div className="p-4 border-t border-slate-800">
          <Link
            href="/"
            className="flex items-center w-full px-3 py-2 text-sm font-medium text-slate-400 rounded-lg hover:text-white hover:bg-slate-800 transition-colors"
          >
            <ArrowLeft className="h-5 w-5 mr-3 text-slate-500" />
            Back to Home
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        <header className="h-16 bg-slate-900 border-b border-slate-800 flex items-center justify-between px-6">
          <h2 className="text-xl font-semibold text-white">Interactive Demo Dashboard</h2>
          <div className="flex items-center space-x-4">
            <Link href="/register" className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded-full transition-colors">
              Create Real Account
            </Link>
          </div>
        </header>
        
        <div className="flex-1 overflow-auto p-6 bg-slate-950">
          <div className="max-w-6xl mx-auto space-y-8">
            <div className="bg-indigo-900/20 border border-indigo-500/30 rounded-xl p-6 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
              <div>
                <h3 className="text-lg font-semibold text-indigo-300 mb-1">Welcome to the Interactive Demo!</h3>
                <p className="text-slate-400 text-sm">This is a static preview. To use the AI endpoints, connect to MongoDB, and save your profile, please register for a free account.</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-sm flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-400">Profile Health</p>
                  <p className="text-3xl font-bold text-white mt-2">85%</p>
                </div>
                <div className="h-12 w-12 rounded-full bg-emerald-500/10 flex items-center justify-center">
                  <User className="h-6 w-6 text-emerald-400" />
                </div>
              </div>
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-sm flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-400">Career Readiness</p>
                  <p className="text-3xl font-bold text-white mt-2">78/100</p>
                </div>
                <div className="h-12 w-12 rounded-full bg-indigo-500/10 flex items-center justify-center">
                  <Target className="h-6 w-6 text-indigo-400" />
                </div>
              </div>
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-sm flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-400">Skills Logged</p>
                  <p className="text-3xl font-bold text-white mt-2">12</p>
                </div>
                <div className="h-12 w-12 rounded-full bg-cyan-500/10 flex items-center justify-center">
                  <Brain className="h-6 w-6 text-cyan-400" />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-sm">
                <h3 className="text-lg font-bold text-white mb-4">Sample Profile: Alex Developer</h3>
                <div className="space-y-4">
                  <div className="flex justify-between border-b border-slate-800 pb-2">
                    <span className="text-slate-400">Target Role</span>
                    <span className="text-white font-medium">Full Stack Engineer</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-800 pb-2">
                    <span className="text-slate-400">Education</span>
                    <span className="text-white font-medium">B.Tech Computer Science (2025)</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-800 pb-2">
                    <span className="text-slate-400">Location</span>
                    <span className="text-white font-medium">San Francisco, CA</span>
                  </div>
                </div>
              </div>
              
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-sm">
                <h3 className="text-lg font-bold text-white mb-4">Logged Skills</h3>
                <div className="flex flex-wrap gap-2">
                  {["JavaScript", "React", "Node.js", "Python", "MongoDB", "Git", "Docker", "Tailwind CSS", "Next.js", "AWS"].map((skill) => (
                    <span key={skill} className="px-3 py-1 bg-slate-800 text-indigo-300 rounded-full text-sm font-medium border border-slate-700">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
