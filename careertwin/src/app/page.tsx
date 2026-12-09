import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Brain, Target, LineChart, FileText, Briefcase, Zap } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-slate-950 text-slate-50">
      {/* Navbar */}
      <header className="px-4 lg:px-6 h-16 flex items-center border-b border-slate-800 bg-slate-950/80 backdrop-blur-md sticky top-0 z-50">
        <Link className="flex items-center justify-center" href="/">
          <Brain className="h-6 w-6 text-indigo-500 mr-2" />
          <span className="font-bold text-xl tracking-tight text-white">CareerTwin</span>
        </Link>
        <nav className="ml-auto flex gap-4 sm:gap-6 items-center">
          <Link className="text-sm font-medium hover:text-indigo-400 transition-colors" href="#features">
            Features
          </Link>
          <Link className="text-sm font-medium hover:text-indigo-400 transition-colors" href="#how-it-works">
            How it Works
          </Link>
          <Link href="/login" className="text-sm font-medium hover:text-indigo-400 transition-colors">
            Login
          </Link>
          <Link 
            href="/register" 
            className="inline-flex shrink-0 items-center justify-center border border-transparent whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 h-8 px-4 text-sm font-medium bg-indigo-600 hover:bg-indigo-700 text-white rounded-full"
          >
            Create Your Twin
          </Link>
        </nav>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48 relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-900/40 via-slate-950 to-slate-950"></div>
          <div className="container px-4 md:px-6 relative z-10 mx-auto">
            <div className="flex flex-col items-center space-y-8 text-center">
              <div className="space-y-4 max-w-3xl">
                <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl/none bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-purple-400 to-cyan-400">
                  Your Career Has a Digital Twin.
                </h1>
                <p className="mx-auto max-w-[700px] text-slate-300 md:text-xl/relaxed lg:text-2xl/relaxed font-medium">
                  Understand Your Skills. Predict Your Career. Build Your Future.
                </p>
                <p className="mx-auto max-w-[800px] text-slate-400 md:text-lg/relaxed">
                  CareerTwin uses AI to understand your skills, identify your gaps, recommend career paths, and build a personalized roadmap toward your goals.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link 
                  href="/register" 
                  className="inline-flex shrink-0 items-center justify-center border border-transparent whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 text-base font-medium bg-indigo-600 hover:bg-indigo-700 text-white rounded-full h-12 px-8"
                >
                  Create Your Digital Twin <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
                <Link 
                  href="/demo"
                  className="inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 text-base font-medium rounded-full h-12 px-8 border border-slate-700 text-slate-950 bg-slate-100 hover:bg-slate-200"
                >
                  Explore Demo
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Statistics */}
        <section className="w-full py-12 border-y border-slate-800 bg-slate-900/50">
          <div className="container px-4 md:px-6 mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-3xl font-bold text-indigo-400">10K+</div>
                <div className="text-sm text-slate-400 mt-1">Skills Analyzed</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-purple-400">50+</div>
                <div className="text-sm text-slate-400 mt-1">Career Paths</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-cyan-400">100+</div>
                <div className="text-sm text-slate-400 mt-1">Learning Resources</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-emerald-400">24/7</div>
                <div className="text-sm text-slate-400 mt-1">AI-Powered Guidance</div>
              </div>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section id="how-it-works" className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6 mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-white">How It Works</h2>
              <p className="mt-4 text-slate-400 md:text-lg">Five simple steps to unlock your potential.</p>
            </div>
            <div className="grid md:grid-cols-5 gap-6 text-center">
              {[
                { step: "1", title: "Build Your Profile", desc: "Enter your academics, projects, and goals." },
                { step: "2", title: "Analyze Your Skills", desc: "Our AI assesses your current capabilities." },
                { step: "3", title: "Discover Opportunities", desc: "Find the career paths that match your profile." },
                { step: "4", title: "Follow Roadmap", desc: "Get a personalized step-by-step learning plan." },
                { step: "5", title: "Track Your Growth", desc: "Watch your Digital Twin evolve as you learn." },
              ].map((item, i) => (
                <div key={i} className="flex flex-col items-center">
                  <div className="w-12 h-12 rounded-full bg-indigo-900/50 border border-indigo-500/50 flex items-center justify-center text-xl font-bold text-indigo-400 mb-4 shadow-[0_0_15px_rgba(99,102,241,0.2)]">
                    {item.step}
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">{item.title}</h3>
                  <p className="text-sm text-slate-400">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="w-full py-12 md:py-24 lg:py-32 bg-slate-900/30">
          <div className="container px-4 md:px-6 mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-white">Powerful AI Features</h2>
              <p className="mt-4 text-slate-400 md:text-lg">Everything you need to become career-ready.</p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { icon: Target, title: "AI Career Matching", desc: "Find your ideal role based on your unique skill set and interests." },
                { icon: Zap, title: "Skill Gap Analysis", desc: "Identify exactly what you need to learn to reach your dream job." },
                { icon: LineChart, title: "Personalized Roadmap", desc: "Follow an AI-generated learning schedule tailored to your pace." },
                { icon: FileText, title: "Resume Intelligence", desc: "Get instant feedback on your resume to pass ATS screens." },
                { icon: Briefcase, title: "Internship Readiness", desc: "Know exactly when you're ready to apply for internships." },
                { icon: Brain, title: "AI Career Advisor", desc: "Chat with an AI that knows your entire profile and guides you 24/7." },
              ].map((feature, i) => (
                <div key={i} className="p-6 rounded-2xl bg-slate-900 border border-slate-800 hover:border-indigo-500/50 transition-colors group">
                  <feature.icon className="h-10 w-10 text-indigo-400 mb-4 group-hover:text-indigo-300 transition-colors" />
                  <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
                  <p className="text-slate-400">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="w-full py-6 border-t border-slate-800 bg-slate-950">
        <div className="container px-4 md:px-6 mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center">
            <Brain className="h-5 w-5 text-indigo-500 mr-2" />
            <span className="font-semibold text-white">CareerTwin</span>
          </div>
          <p className="text-sm text-slate-500">
            © 2026 CareerTwin. All rights reserved.
          </p>
          <div className="flex gap-4">
            <Link className="text-sm text-slate-500 hover:text-white" href="#">About</Link>
            <Link className="text-sm text-slate-500 hover:text-white" href="#">Privacy</Link>
            <Link className="text-sm text-slate-500 hover:text-white" href="#">Terms</Link>
            <Link className="text-sm text-slate-500 hover:text-white" href="#">Contact</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
