"use client";

import { Card } from "@/components/ui/Card";
import { TrendingUp, Users, DollarSign, Activity, Zap } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

const data = [
  { name: 'Mon', value: 400, engagement: 240 },
  { name: 'Tue', value: 300, engagement: 139 },
  { name: 'Wed', value: 200, engagement: 980 },
  { name: 'Thu', value: 278, engagement: 390 },
  { name: 'Fri', value: 189, engagement: 480 },
  { name: 'Sat', value: 239, engagement: 380 },
  { name: 'Sun', value: 349, engagement: 430 },
];

export default function Home() {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight neon-text text-white">Dashboard</h2>
          <p className="text-slate-400">System Status: <span className="text-emerald-400">Operational</span></p>
        </div>
        <div className="flex gap-2">
            <button className="px-4 py-2 bg-cyan-600/20 text-cyan-400 border border-cyan-500/50 rounded-lg hover:bg-cyan-600/30 transition-all flex items-center gap-2">
                <Zap size={16} /> Deploy Agent
            </button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card className="glass relative overflow-hidden group">
            <div className="absolute -right-6 -top-6 w-24 h-24 bg-cyan-500/10 rounded-full blur-2xl group-hover:bg-cyan-500/20 transition-all" />
            <div className="flex flex-col space-y-1">
                <span className="text-sm font-medium text-slate-400">Total Revenue</span>
                <span className="text-2xl font-bold text-white">$45,231.89</span>
            </div>
            <div className="mt-4 flex items-center text-xs text-emerald-400">
                <TrendingUp size={14} className="mr-1" /> +20.1% from last month
            </div>
            <DollarSign className="absolute right-6 top-6 text-slate-700 group-hover:text-cyan-500/50 transition-colors" size={24} />
        </Card>

        <Card className="glass relative overflow-hidden group">
             <div className="absolute -right-6 -top-6 w-24 h-24 bg-purple-500/10 rounded-full blur-2xl group-hover:bg-purple-500/20 transition-all" />
            <div className="flex flex-col space-y-1">
                <span className="text-sm font-medium text-slate-400">Active Agents</span>
                <span className="text-2xl font-bold text-white">12</span>
            </div>
            <div className="mt-4 flex items-center text-xs text-emerald-400">
                <Activity size={14} className="mr-1" /> All systems normal
            </div>
            <Activity className="absolute right-6 top-6 text-slate-700 group-hover:text-purple-500/50 transition-colors" size={24} />
        </Card>

         <Card className="glass relative overflow-hidden group">
             <div className="absolute -right-6 -top-6 w-24 h-24 bg-blue-500/10 rounded-full blur-2xl group-hover:bg-blue-500/20 transition-all" />
            <div className="flex flex-col space-y-1">
                <span className="text-sm font-medium text-slate-400">Audience Reach</span>
                <span className="text-2xl font-bold text-white">+573.2K</span>
            </div>
            <div className="mt-4 flex items-center text-xs text-emerald-400">
                <TrendingUp size={14} className="mr-1" /> +12% since yesterday
            </div>
            <Users className="absolute right-6 top-6 text-slate-700 group-hover:text-blue-500/50 transition-colors" size={24} />
        </Card>
        
        <Card className="glass relative overflow-hidden group">
             <div className="absolute -right-6 -top-6 w-24 h-24 bg-rose-500/10 rounded-full blur-2xl group-hover:bg-rose-500/20 transition-all" />
            <div className="flex flex-col space-y-1">
                <span className="text-sm font-medium text-slate-400">Viral Content</span>
                <span className="text-2xl font-bold text-white">89</span>
            </div>
            <div className="mt-4 flex items-center text-xs text-rose-400">
                <Activity size={14} className="mr-1" /> High engagement detected
            </div>
            <Zap className="absolute right-6 top-6 text-slate-700 group-hover:text-rose-500/50 transition-colors" size={24} />
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-7">
        <Card className="col-span-4" title="Growth Analytics">
          <div className="h-[300px] w-full mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorEngage" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="name" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value}`} />
                <Tooltip 
                    contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '8px' }}
                    itemStyle={{ color: '#cbd5e1' }}
                />
                <Area type="monotone" dataKey="value" stroke="#06b6d4" strokeWidth={2} fillOpacity={1} fill="url(#colorValue)" />
                <Area type="monotone" dataKey="engagement" stroke="#8b5cf6" strokeWidth={2} fillOpacity={1} fill="url(#colorEngage)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="col-span-3" title="Active Protocols">
            <div className="space-y-4">
                {[
                    { name: 'Scout Protocol', status: 'Scanning', color: 'text-blue-400' },
                    { name: 'Brain Engine', status: 'Generating', color: 'text-purple-400' },
                    { name: 'Creative Studio', status: 'Rendering', color: 'text-rose-400' },
                    { name: 'Dispatcher', status: 'Scheduled', color: 'text-amber-400' },
                ].map((item, i) => (
                    <div key={i} className="flex items-center justify-between p-3 bg-slate-900/50 rounded-lg border border-slate-800">
                        <div className="flex items-center gap-3">
                            <div className={`w-2 h-2 rounded-full animate-pulse ${item.status === 'Scanning' ? 'bg-blue-500' : item.status === 'Generating' ? 'bg-purple-500' : item.status === 'Rendering' ? 'bg-rose-500' : 'bg-amber-500'}`} />
                            <span className="text-sm font-medium text-slate-200">{item.name}</span>
                        </div>
                        <span className={`text-xs ${item.color}`}>{item.status}</span>
                    </div>
                ))}
            </div>
            
            <div className="mt-6 p-4 bg-cyan-950/20 border border-cyan-900/50 rounded-xl">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-xs text-cyan-500 font-semibold uppercase tracking-wider">System Load</span>
                    <span className="text-xs text-cyan-400">42%</span>
                </div>
                <div className="w-full bg-slate-900 rounded-full h-1.5 overflow-hidden">
                    <div className="bg-cyan-500 h-1.5 rounded-full w-[42%]" />
                </div>
            </div>
        </Card>
      </div>
    </div>
  );
}
