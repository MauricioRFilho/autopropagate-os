"use client";

import { Card } from "@/components/ui/Card";
import { Calendar, Clock, CheckCircle, AlertCircle } from "lucide-react";

export default function DispatcherPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold tracking-tight neon-text text-white">Dispatcher</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
            <Card title="Upcoming Schedule">
                <div className="space-y-4">
                    {[
                        { time: '14:30', platform: 'Instagram', title: 'Product Launch Teaser', status: 'pending' },
                        { time: '16:15', platform: 'TikTok', title: 'Behind the Scenes', status: 'pending' },
                        { time: '18:00', platform: 'YouTube Shorts', title: 'Tech Review Snippet', status: 'queued' },
                        { time: 'Tomorrow', platform: 'Instagram', title: 'User Testimonial', status: 'queued' },
                    ].map((item, i) => (
                        <div key={i} className="flex items-center justify-between p-4 bg-slate-900/50 rounded-xl border border-slate-800 hover:border-cyan-900/50 transition-colors">
                            <div className="flex items-center gap-4">
                                <div className="flex flex-col items-center justify-center w-12 h-12 bg-slate-950 rounded-lg border border-slate-800">
                                    <Clock size={16} className="text-cyan-400" />
                                    <span className="text-[10px] font-mono text-slate-400 mt-1">{item.time}</span>
                                </div>
                                <div>
                                    <h4 className="font-medium text-slate-200">{item.title}</h4>
                                    <span className="text-xs text-slate-500">{item.platform}</span>
                                </div>
                            </div>
                            <span className={`px-2 py-1 rounded text-xs ${item.status === 'pending' ? 'bg-amber-500/10 text-amber-400' : 'bg-slate-500/10 text-slate-400'}`}>
                                {item.status}
                            </span>
                        </div>
                    ))}
                </div>
            </Card>
        </div>

        <div className="space-y-6">
             <Card title="Queue Status">
                 <div className="flex items-center justify-center py-8">
                    <div className="relative w-32 h-32">
                        <svg className="w-full h-full transform -rotate-90">
                            <circle cx="64" cy="64" r="56" stroke="#1e293b" strokeWidth="8" fill="transparent" />
                            <circle cx="64" cy="64" r="56" stroke="#06b6d4" strokeWidth="8" fill="transparent" strokeDasharray="351.85" strokeDashoffset="100" />
                        </svg>
                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                            <span className="text-2xl font-bold text-white">72%</span>
                            <span className="text-xs text-slate-400">Capacity</span>
                        </div>
                    </div>
                 </div>
                 <div className="space-y-2 mt-4">
                    <div className="flex justify-between text-sm">
                        <span className="text-slate-400">Processed Today</span>
                        <span className="text-white">143</span>
                    </div>
                    <div className="flex justify-between text-sm">
                        <span className="text-slate-400">Failed</span>
                        <span className="text-rose-400">2</span>
                    </div>
                 </div>
             </Card>

             <Card>
                <div className="flex items-start gap-3">
                    <AlertCircle className="text-amber-400 shrink-0" size={20} />
                    <div>
                        <h4 className="text-sm font-medium text-amber-400">API Latency Warning</h4>
                        <p className="text-xs text-slate-400 mt-1">Instagram API response time is higher than usual (1.2s). Deliveries may be delayed.</p>
                    </div>
                </div>
             </Card>
        </div>
      </div>
    </div>
  );
}
