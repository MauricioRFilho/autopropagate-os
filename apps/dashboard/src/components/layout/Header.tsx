import { Bell, Search, User } from "lucide-react";

export function Header() {
  return (
    <header className="h-16 border-b border-slate-800 bg-slate-950/50 backdrop-blur-xl flex items-center justify-between px-6 fixed top-0 right-0 left-64 z-40">
      <div className="flex items-center gap-4 bg-slate-900/50 px-4 py-2 rounded-full border border-slate-800 w-96">
        <Search size={18} className="text-slate-500" />
        <input 
          type="text" 
          placeholder="Search commands..." 
          className="bg-transparent border-none outline-none text-sm text-slate-300 w-full placeholder:text-slate-600"
        />
      </div>

      <div className="flex items-center gap-4">
        <button className="p-2 rounded-full hover:bg-slate-800 text-slate-400 hover:text-cyan-400 transition-colors relative">
          <Bell size={20} />
          <span className="absolute top-2 right-2 w-2 h-2 bg-cyan-500 rounded-full animate-pulse" />
        </button>
        <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center text-xs font-bold text-white border border-slate-800">
          AI
        </div>
      </div>
    </header>
  );
}
