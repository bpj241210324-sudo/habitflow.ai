"use client";
import React, { useState, useEffect } from 'react';
import { Moon, Sun, Printer, MessageSquare, Globe, Sparkles, CheckCircle, Flame } from 'lucide-react';

// --- CONFIGURATION ---
const translations = {
  en: {
    title: "HabitFlow AI",
    subtitle: "Your Personal Growth Architect",
    desc: "Master your daily routine with AI-powered insights.",
    gallery: "Habit Templates",
    chat: "AI Mentor",
    print: "Print Weekly Report",
    quoteTitle: "Daily Motivation",
    streak: "Activity Streak",
    chatPlaceholder: "Ask for advice...",
    chatWelcome: "Hello! I am your AI Mentor. Ready to build a new habit?",
  },
  ms: {
    title: "HabitFlow AI",
    subtitle: "Arkitek Pertumbuhan Anda",
    desc: "Kuasai rutin harian anda dengan panduan AI.",
    gallery: "Templat Tabiat",
    chat: "Mentor AI",
    print: "Cetak Laporan",
    quoteTitle: "Motivasi Harian",
    streak: "Rekod Aktiviti",
    chatPlaceholder: "Minta nasihat...",
    chatWelcome: "Helo! Saya Mentor AI anda. Sedia untuk bina tabiat baru?",
  }
};

const habitTemplates = [
  { id: 1, title: "Code & Coffee", icon: "☕", desc: "1hr coding before work", color: "bg-yellow-100 dark:bg-yellow-900" },
  { id: 2, title: "75 Hard", icon: "💪", desc: "2 Workouts + 4L Water", color: "bg-red-100 dark:bg-red-900" },
  { id: 3, title: "Digital Detox", icon: "📵", desc: "No screens after 9 PM", color: "bg-green-100 dark:bg-green-900" },
  { id: 4, title: "Reader's Club", icon: "📚", desc: "Read 20 pages daily", color: "bg-blue-100 dark:bg-blue-900" },
];

export default function Home() {
  // --- STATE ---
  const [darkMode, setDarkMode] = useState(false);
  const [lang, setLang] = useState('en');
  const [quote, setQuote] = useState({ text: "Loading motivation...", author: "..." });
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState([]);
  const [inputMsg, setInputMsg] = useState('');

  const t = translations[lang];

  // --- EFFECT: Initialize Chat & Fetch Quote ---
  useEffect(() => {
    // Set initial welcome message
    setChatMessages([{ sender: 'bot', text: translations[lang].chatWelcome }]);

    // API Feature: Fetch Quote
    const fetchQuote = async () => {
      try {
        const res = await fetch('https://api.quotable.io/random?tags=inspirational');
        if (!res.ok) throw new Error("Failed");
        const data = await res.json();
        setQuote({ text: data.content, author: data.author });
      } catch (error) {
        // Fallback if API fails (Ensures "No Errors" requirement)
        setQuote({ text: "Success is the sum of small efforts, repeated day in and day out.", author: "Robert Collier" });
      }
    };
    fetchQuote();
  }, [lang]);

  // --- HANDLERS ---
  const handlePrint = () => window.print();

  const handleChatSend = (e) => {
    e.preventDefault();
    if (!inputMsg.trim()) return;
    
    const userText = inputMsg;
    setChatMessages(prev => [...prev, { sender: 'user', text: userText }]);
    setInputMsg('');

    // Simulate AI Intelligence
    setTimeout(() => {
      let botReply = lang === 'en' 
        ? "That is a great focus! Try setting a specific time for it tomorrow."
        : "Itu fokus yang hebat! Cuba tetapkan masa khusus untuknya esok.";
      
      setChatMessages(prev => [...prev, { sender: 'bot', text: botReply }]);
    }, 800);
  };

  // Add this useEffect to SAVE the theme
useEffect(() => {
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'dark') {
    setDarkMode(true);
  }
}, []);

// Update the toggle function to SAVE to localStorage
const toggleTheme = () => {
  const newMode = !darkMode;
  setDarkMode(newMode);
  localStorage.setItem('theme', newMode ? 'dark' : 'light');
};

return (
    <div className={`${darkMode ? 'dark' : ''}`}>
      <div className="min-h-screen bg-gray-50 dark:bg-slate-950 text-slate-900 dark:text-gray-100 font-sans transition-colors duration-300">
        
        {/* --- NAVBAR --- */}
        <nav className="sticky top-0 z-40 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md border-b border-gray-200 dark:border-slate-800 px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="bg-blue-600 p-2 rounded-lg text-white shadow-lg shadow-blue-500/30">
              <Sparkles size={20} />
            </div>
            <h1 className="text-xl font-bold tracking-tight">{t.title}</h1>
          </div>
          
          <div className="flex items-center gap-3">
            <button onClick={() => setLang(l => l === 'en' ? 'ms' : 'en')} className="p-2 text-sm font-medium hover:bg-gray-100 dark:hover:bg-slate-800 rounded-md transition-colors flex items-center gap-2">
              <Globe size={18} /> {lang.toUpperCase()}
            </button>
            <button onClick={toggleTheme} className="p-2 hover:bg-gray-100 dark:hover:bg-slate-800 rounded-md transition-colors">
              {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <button onClick={handlePrint} className="hidden sm:flex bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-4 py-2 rounded-lg text-sm font-semibold hover:opacity-90 items-center gap-2 transition-all">
              <Printer size={18} /> {t.print}
            </button>
          </div>
        </nav>

        {/* --- HERO SECTION --- */}
        <main className="max-w-5xl mx-auto px-6 py-12 space-y-16">
          <header className="text-center space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-xs font-bold uppercase tracking-wider">
              <Sparkles size={12} /> AI Powered V1.0
            </div>
            <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent">
              {t.subtitle}
            </h1>
            <p className="text-xl text-gray-500 dark:text-slate-400 max-w-2xl mx-auto">
              {t.desc}
            </p>
          </header>

          {/* --- EXTERNAL API WIDGET --- */}
          <section className="bg-white dark:bg-slate-900 p-8 rounded-2xl border border-gray-200 dark:border-slate-800 shadow-xl shadow-gray-200/50 dark:shadow-none text-center relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-blue-500 to-purple-500"></div>
            <h3 className="text-sm font-bold uppercase text-gray-400 mb-3 tracking-widest">{t.quoteTitle}</h3>
            <blockquote className="text-2xl font-serif italic text-slate-700 dark:text-slate-200 relative z-10">
              "{quote.text}"
            </blockquote>
            <cite className="block mt-4 font-semibold text-blue-600 dark:text-blue-400 not-italic">— {quote.author}</cite>
          </section>

          {/* --- DASHBOARD GRID --- */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* STREAK CARD */}
            <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-gray-200 dark:border-slate-800 shadow-sm md:col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <Flame className="text-orange-500 fill-orange-500" />
                <h3 className="font-bold text-lg">{t.streak}</h3>
              </div>
              <div className="flex items-end justify-between h-32 gap-2">
                {[35, 60, 25, 65, 80, 50, 95].map((h, i) => (
                  <div key={i} className="w-full bg-gray-100 dark:bg-slate-800 rounded-t-lg relative group">
                    <div 
                      style={{ height: `${h}%` }} 
                      className="absolute bottom-0 w-full bg-blue-500 rounded-t-lg group-hover:bg-blue-400 transition-all duration-300"
                    ></div>
                  </div>
                ))}
              </div>
              <div className="flex justify-between mt-3 text-xs text-gray-400 font-mono">
                <span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span><span>S</span>
              </div>
            </div>

            {/* QUICK STATS */}
            <div className="bg-gradient-to-br from-violet-600 to-indigo-700 p-6 rounded-2xl text-white shadow-lg flex flex-col justify-between">
              <div>
                <h3 className="font-bold opacity-80">Completion Rate</h3>
                <div className="text-4xl font-bold mt-2">87%</div>
              </div>
              <div className="flex items-center gap-2 bg-white/20 p-3 rounded-lg backdrop-blur-sm">
                <CheckCircle size={20} />
                <span className="text-sm font-medium">On track this week</span>
              </div>
            </div>
          </div>

          {/* --- GALLERY FEATURE --- */}
          <section>
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <div className="w-2 h-8 bg-blue-600 rounded-full"></div>
              {t.gallery}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {habitTemplates.map((habit) => (
                <div key={habit.id} className={`${habit.color} p-6 rounded-xl border border-transparent hover:border-blue-500/30 transition-all cursor-pointer hover:-translate-y-1`}>
                  <div className="text-3xl mb-3">{habit.icon}</div>
                  <h3 className="font-bold text-slate-900 dark:text-white">{habit.title}</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">{habit.desc}</p>
                </div>
              ))}
            </div>
          </section>
        </main>

        {/* --- CHATBOT WIDGET --- */}
        <div className="fixed bottom-6 right-6 z-50 no-print">
          {isChatOpen && (
            <div className="absolute bottom-16 right-0 w-80 bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-gray-200 dark:border-slate-800 overflow-hidden animate-fade-in-up">
              <div className="bg-slate-100 dark:bg-slate-800 p-4 border-b border-gray-200 dark:border-slate-700 flex justify-between items-center">
                <span className="font-bold text-sm flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div> {t.chat}
                </span>
                <button onClick={() => setIsChatOpen(false)} className="text-gray-400 hover:text-red-500">✕</button>
              </div>
              <div className="h-64 overflow-y-auto p-4 space-y-3 bg-white dark:bg-slate-950">
                {chatMessages.map((msg, i) => (
                  <div key={i} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[85%] px-4 py-2 rounded-2xl text-sm ${
                      msg.sender === 'user' 
                      ? 'bg-blue-600 text-white rounded-br-sm' 
                      : 'bg-gray-100 dark:bg-slate-800 text-slate-800 dark:text-gray-200 rounded-bl-sm'
                    }`}>
                      {msg.text}
                    </div>
                  </div>
                ))}
              </div>
              <form onSubmit={handleChatSend} className="p-3 bg-white dark:bg-slate-900 border-t border-gray-200 dark:border-slate-800">
                <input 
                  type="text" 
                  value={inputMsg}
                  onChange={(e) => setInputMsg(e.target.value)}
                  placeholder={t.chatPlaceholder}
                  className="w-full bg-gray-100 dark:bg-slate-800 px-4 py-2 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </form>
            </div>
          )}
          <button 
            onClick={() => setIsChatOpen(!isChatOpen)} 
            className="w-14 h-14 bg-blue-600 text-white rounded-full flex items-center justify-center shadow-lg hover:bg-blue-700 transition-all hover:scale-110 active:scale-95"
          >
            <MessageSquare size={24} />
          </button>
        </div>

        {/* --- HIDDEN PRINT LAYOUT --- */}
        <div className="hidden print:block fixed inset-0 bg-white z-[100] p-10 text-black">
          <div className="text-center mb-10 border-b-2 border-black pb-4">
            <h1 className="text-4xl font-bold uppercase tracking-widest">Habit Report</h1>
            <p className="text-gray-500 mt-2">Generated by HabitFlow AI</p>
          </div>
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-black">
                <th className="py-2 text-xl">Habit Goal</th>
                <th className="py-2 text-xl">Frequency</th>
                <th className="py-2 text-xl">Checkbox</th>
              </tr>
            </thead>
            <tbody>
              {habitTemplates.map((t, i) => (
                <tr key={i} className="border-b border-gray-300">
                  <td className="py-6 text-lg font-bold">{t.title}</td>
                  <td className="py-6 text-gray-600">{t.desc}</td>
                  <td className="py-6"><div className="w-6 h-6 border-2 border-black"></div></td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="mt-10 text-center text-sm text-gray-400">
            Keep this visible to maintain your streak.
          </div>
        </div>

      </div>
    </div>
  );
}