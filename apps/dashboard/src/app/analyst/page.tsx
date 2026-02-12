"use client";

import { Card } from "@/components/ui/Card";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, BarChart, Bar, Legend } from 'recharts';

const timelineData = [
  { name: '00:00', reach: 4000, conversion: 240 },
  { name: '04:00', reach: 3000, conversion: 139 },
  { name: '08:00', reach: 2000, conversion: 98 },
  { name: '12:00', reach: 2780, conversion: 390 },
  { name: '16:00', reach: 1890, conversion: 480 },
  { name: '20:00', reach: 2390, conversion: 380 },
  { name: '24:00', reach: 3490, conversion: 430 },
];

const platformData = [
    { name: 'Instagram', value: 45 },
    { name: 'TikTok', value: 82 },
    { name: 'YouTube', value: 28 },
];

export default function AnalystPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold tracking-tight neon-text text-white">Analyst</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
         <Card title="Traffic vs Conversion (Last 24h)">
            <div className="h-[300px] w-full mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={timelineData}>
                <defs>
                  <linearGradient id="colorReach" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorConv" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="name" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                    contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '8px' }}
                    itemStyle={{ color: '#cbd5e1' }}
                />
                <Area type="monotone" dataKey="reach" stroke="#3b82f6" strokeWidth={2} fillOpacity={1} fill="url(#colorReach)" />
                <Area type="monotone" dataKey="conversion" stroke="#10b981" strokeWidth={2} fillOpacity={1} fill="url(#colorConv)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
         </Card>

         <Card title="Platform Performance (ROI Index)">
            <div className="h-[300px] w-full mt-4">
             <ResponsiveContainer width="100%" height="100%">
                <BarChart data={platformData} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" horizontal={false} />
                    <XAxis type="number" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis dataKey="name" type="category" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} width={80} />
                    <Tooltip 
                        cursor={{fill: '#1e293b'}}
                        contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '8px' }} 
                    />
                    <Bar dataKey="value" fill="#8b5cf6" radius={[0, 4, 4, 0]} barSize={32} />
                </BarChart>
             </ResponsiveContainer>
            </div>
         </Card>
      </div>

      <Card title="Optimization Suggestions">
        <ul className="space-y-4">
            {[
                { title: 'Increase post frequency on TikTok', impact: 'High', desc: 'Algorithm favors 3+ posts daily currently.' },
                { title: 'Use more blue tones in thumbnails', impact: 'Medium', desc: 'A/B testing shows 15% higher CTR.' },
                { title: 'Shift posting time to 19:00', impact: 'Low', desc: 'Minor engagement spike detected.' }
            ].map((item, i) => (
                <li key={i} className="flex items-start justify-between p-4 bg-slate-900/30 rounded-lg border border-slate-800">
                    <div>
                        <h5 className="text-sm font-medium text-slate-200">{item.title}</h5>
                        <p className="text-xs text-slate-500 mt-1">{item.desc}</p>
                    </div>
                    <span className={`text-xs px-2 py-1 rounded ${item.impact === 'High' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-blue-500/10 text-blue-400'}`}>
                        {item.impact} Impact
                    </span>
                </li>
            ))}
        </ul>
      </Card>
    </div>
  );
}
