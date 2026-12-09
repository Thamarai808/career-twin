"use client";

import { useState } from "react";
import { MessageSquare, Send, Bot, User } from "lucide-react";

export default function AIAdvisorPage() {
  const [messages, setMessages] = useState([
    { role: "ai", content: "Hi! I am your AI Career Advisor. I have context on your Digital Twin. What would you like to discuss about your career, skills, or roadmap?" }
  ]);
  const [input, setInput] = useState("");

  const [isTyping, setIsTyping] = useState(false);

  const handleSend = async (e: any) => {
    e.preventDefault();
    if (!input.trim()) return;

    const newMsgs = [...messages, { role: "user", content: input }];
    setMessages(newMsgs);
    setInput("");
    setIsTyping(true);

    try {
      const profileRes = await fetch("/api/profile");
      const profileData = await profileRes.json();
      const p = profileData.profile || {};
      
      const res = await fetch("/api/ai/advisor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: input,
          profile: {
            skills: p.interests || ["JavaScript"], 
            projects: [],
            careerGoal: p.careerGoal || "Software Developer",
            education: p.education || {}
          },
          history: newMsgs.map(m => ({ role: m.role, content: m.content }))
        })
      });
      
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to connect to AI");
      
      setMessages([...newMsgs, { role: "ai", content: data.reply }]);
    } catch (error) {
      setMessages([...newMsgs, { role: "ai", content: "I'm having trouble connecting to the CareerTwin AI engine right now. Please try again later." }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto flex flex-col h-[calc(100vh-8rem)]">
      <div className="mb-6 shrink-0">
        <h1 className="text-3xl font-bold text-white mb-2 flex items-center">
          <MessageSquare className="mr-3 text-indigo-400 h-8 w-8" />
          AI Career Advisor
        </h1>
        <p className="text-slate-400">Ask questions about your profile, career readiness, and learning path.</p>
      </div>

      <div className="flex-1 bg-slate-900 border border-slate-800 rounded-xl shadow-sm flex flex-col overflow-hidden">
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {messages.map((msg, idx) => (
            <div key={idx} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
              <div className={`flex items-start max-w-[80%] ${msg.role === "user" ? "flex-row-reverse" : "flex-row"}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${msg.role === "user" ? "bg-indigo-600 ml-3" : "bg-slate-800 border border-slate-700 mr-3"}`}>
                  {msg.role === "user" ? <User className="h-4 w-4 text-white" /> : <Bot className="h-4 w-4 text-indigo-400" />}
                </div>
                <div className={`p-4 rounded-2xl ${msg.role === "user" ? "bg-indigo-600 text-white rounded-tr-sm" : "bg-slate-800 text-slate-200 rounded-tl-sm"}`}>
                  {msg.content}
                </div>
              </div>
            </div>
          ))}
          {isTyping && (
            <div className="flex justify-start">
              <div className="flex items-start max-w-[80%] flex-row">
                <div className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 bg-slate-800 border border-slate-700 mr-3">
                  <Bot className="h-4 w-4 text-indigo-400" />
                </div>
                <div className="p-4 rounded-2xl bg-slate-800 text-slate-200 rounded-tl-sm flex items-center gap-1.5 h-[52px]">
                  <div className="w-2 h-2 bg-slate-500 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-slate-500 rounded-full animate-bounce delay-150"></div>
                  <div className="w-2 h-2 bg-slate-500 rounded-full animate-bounce delay-300"></div>
                </div>
              </div>
            </div>
          )}
        </div>
        <div className="p-4 bg-slate-950 border-t border-slate-800">
          <form onSubmit={handleSend} className="relative">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask me about your career gap..."
              className="w-full bg-slate-900 border border-slate-700 rounded-full py-3 pl-6 pr-12 text-white focus:outline-none focus:border-indigo-500"
            />
            <button type="submit" className="absolute right-2 top-2 p-1.5 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 transition-colors">
              <Send className="h-5 w-5" />
            </button>
          </form>
          <div className="flex gap-2 mt-3 overflow-x-auto pb-2 scrollbar-hide">
            {["What should I learn next?", "Am I ready for an internship?", "Why is my readiness score 78?"].map((q) => (
              <button key={q} onClick={() => setInput(q)} className="text-xs bg-slate-800 text-slate-300 px-3 py-1.5 rounded-full whitespace-nowrap hover:bg-slate-700">
                {q}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
