import React, { useState, useRef, useEffect } from 'react';
import { Send, X, Bot, User, Loader2, Sparkles, ChevronDown } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../../lib/utils';

const ai = new GoogleGenAI({ apiKey: import.meta.env.VITE_GEMINI_API_KEY });

type Message = { role: 'bot' | 'user'; content: string };

export default function ChatBot({ variant = 'floating' }: { variant?: 'floating' | 'inline' }) {
  const [isOpen, setIsOpen]     = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: 'bot', content: 'Hello! I\'m your **MedPro Assistant** 🏥\n\nI have live access to your hospital data. Ask me anything about doctors, staff, attendance, or get AI-driven insights!' }
  ]);
  const [input, setInput]       = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [doctors, setDoctors]   = useState<any[]>([]);
  const [staff, setStaff]       = useState<any[]>([]);
  const [attendance, setAttendance] = useState<any[]>([]);

  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef  = useRef<HTMLInputElement>(null);

  useEffect(() => {
    fetch("http://localhost:5000/doctors").then(r => r.json()).then(setDoctors).catch(() => {});
    fetch("http://localhost:5000/staff").then(r => r.json()).then(setStaff).catch(() => {});
    fetch("http://localhost:5000/attendance").then(r => r.json()).then(setAttendance).catch(() => {});
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  useEffect(() => {
    if (isOpen) setTimeout(() => inputRef.current?.focus(), 300);
  }, [isOpen]);

  const hospitalContext = `
You are MedPro Assistant, an AI for a Hospital Management System. 
Answer questions based on this LIVE hospital data:

DOCTORS (${doctors.length} total):
${doctors.map(d => `- ${d.name} | ${d.department} | Status: ${d.status} | Shift: ${d.shift}`).join('\n')}

STAFF (${staff.length} total):
${staff.map(s => `- ${s.name} | ${s.role} | Dept: ${s.department}`).join('\n')}

ATTENDANCE RECORDS (${attendance.length} total):
${attendance.map(a => `- ${a.doctorName}: ${a.loginTime}–${a.logoutTime} (${a.totalHours}h)${a.isIrregular ? ' ⚠️ IRREGULAR' : ''}`).join('\n')}

Irregular attendance cases: ${attendance.filter(a => a.isIrregular).length}
On Leave: ${doctors.filter(d => d.status === 'On Leave').length} doctors
Available: ${doctors.filter(d => d.status === 'Available').length} doctors

Be concise, helpful, and professional. Use bullet points where appropriate.
`;

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;
    const userMsg = input.trim();
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await ai.models.generateContent({
        model: "gemini-2.0-flash",
        contents: [{ role: 'user', parts: [{ text: hospitalContext + "\n\nUser Question: " + userMsg }] }]
      });
      setMessages(prev => [...prev, { role: 'bot', content: response.text ?? "Sorry, I couldn't get a response." }]);
    } catch {
      setMessages(prev => [...prev, { role: 'bot', content: "⚠️ Error connecting to AI. Please check your API key." }]);
    }

    setIsLoading(false);
  };

  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(); }
  };

  const quickPrompts = [
    "Which doctors are available now?",
    "Show me irregular attendance",
    "How many staff in Cardiology?",
    "Who is on leave?",
  ];

  return (
    <>
      {/* Floating Trigger Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className={cn(
          "fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full",
          "bg-gradient-to-br from-[#32E6E6] to-[#0ea5e9] shadow-2xl shadow-cyan-500/40",
          "flex items-center justify-center text-white",
          "transition-all duration-300"
        )}
        aria-label="Toggle AI Assistant"
      >
        <AnimatePresence mode="wait">
          {isOpen
            ? <motion.div key="x"   initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}><X className="w-6 h-6" /></motion.div>
            : <motion.div key="bot" initial={{ rotate: 90,  opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.2 }}><Bot className="w-6 h-6" /></motion.div>
          }
        </AnimatePresence>
      </motion.button>

      {/* Chat Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 20 }}
            transition={{ type: "spring", stiffness: 280, damping: 22 }}
            className={cn(
              "fixed bottom-24 right-6 z-50",
              "w-[420px] max-w-[calc(100vw-3rem)]",
              "h-[580px] max-h-[calc(100vh-8rem)]",
              "bg-white rounded-3xl shadow-2xl shadow-slate-900/20",
              "flex flex-col overflow-hidden border border-slate-100"
            )}
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-slate-900 to-slate-800 px-5 py-4 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#32E6E6]/20 flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-[#32E6E6]" />
                </div>
                <div>
                  <p className="text-white font-bold text-sm leading-tight">MedPro Assistant</p>
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                    <p className="text-slate-400 text-xs">Live hospital data • Gemini AI</p>
                  </div>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 text-slate-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
              >
                <ChevronDown className="w-4 h-4" />
              </button>
            </div>

            {/* Messages */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 scroll-smooth">
              {messages.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                  className={cn("flex gap-2.5", msg.role === 'user' ? "flex-row-reverse" : "flex-row")}
                >
                  {/* Avatar */}
                  <div className={cn(
                    "w-7 h-7 rounded-full shrink-0 flex items-center justify-center mt-0.5",
                    msg.role === 'bot'
                      ? "bg-gradient-to-br from-[#32E6E6] to-[#0ea5e9] shadow-sm"
                      : "bg-slate-900"
                  )}>
                    {msg.role === 'bot'
                      ? <Bot className="w-3.5 h-3.5 text-white" />
                      : <User className="w-3.5 h-3.5 text-white" />
                    }
                  </div>
                  {/* Bubble */}
                  <div className={cn(
                    "max-w-[78%] px-3.5 py-2.5 rounded-2xl text-sm leading-relaxed",
                    msg.role === 'bot'
                      ? "bg-slate-50 text-slate-800 rounded-tl-none border border-slate-100"
                      : "bg-slate-900 text-white rounded-tr-none"
                  )}>
                    {msg.content.split('\n').map((line, li) => {
                      const bold = line.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
                      return (
                        <span key={li} className="block" dangerouslySetInnerHTML={{ __html: bold || '&nbsp;' }} />
                      );
                    })}
                  </div>
                </motion.div>
              ))}

              {/* Typing indicator */}
              {isLoading && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-2.5"
                >
                  <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#32E6E6] to-[#0ea5e9] flex items-center justify-center">
                    <Bot className="w-3.5 h-3.5 text-white" />
                  </div>
                  <div className="bg-slate-50 border border-slate-100 px-4 py-3 rounded-2xl rounded-tl-none">
                    <div className="flex gap-1 items-center">
                      {[0, 1, 2].map(i => (
                        <motion.span
                          key={i}
                          className="w-1.5 h-1.5 rounded-full bg-slate-400"
                          animate={{ y: [0, -4, 0] }}
                          transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.15 }}
                        />
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </div>

            {/* Quick Prompts */}
            {messages.length <= 1 && (
              <div className="px-4 pb-2 flex gap-2 overflow-x-auto scrollbar-hide shrink-0">
                {quickPrompts.map(q => (
                  <button
                    key={q}
                    onClick={() => { setInput(q); inputRef.current?.focus(); }}
                    className="shrink-0 text-xs px-3 py-1.5 bg-slate-50 hover:bg-[#32E6E6]/10 hover:text-[#0891b2] border border-slate-200 rounded-full text-slate-600 transition-colors whitespace-nowrap"
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}

            {/* Input */}
            <div className="p-4 border-t border-slate-100 flex gap-3 items-end shrink-0">
              <input
                ref={inputRef}
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={handleKey}
                placeholder="Ask about doctors, staff, attendance..."
                disabled={isLoading}
                className={cn(
                  "flex-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm",
                  "outline-none focus:ring-2 focus:ring-[#32E6E6]/40 focus:border-[#32E6E6] transition-all",
                  "placeholder:text-slate-400 resize-none",
                  isLoading && "opacity-50 cursor-not-allowed"
                )}
              />
              <motion.button
                onClick={handleSend}
                disabled={isLoading || !input.trim()}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={cn(
                  "w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-200",
                  input.trim() && !isLoading
                    ? "bg-gradient-to-br from-[#32E6E6] to-[#0ea5e9] text-white shadow-lg shadow-cyan-500/30"
                    : "bg-slate-100 text-slate-400 cursor-not-allowed"
                )}
              >
                {isLoading
                  ? <Loader2 className="w-4 h-4 animate-spin" />
                  : <Send className="w-4 h-4" />
                }
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}