"use client";

import { Card } from "@/components/ui/Card";
import { ToggleRight } from "lucide-react"; 

function MockToggle({ label, defaultChecked = false }: { label: string, defaultChecked?: boolean }) {
    return (
        <div className="flex items-center justify-between py-3">
            <span className="text-sm text-slate-300">{label}</span>
            <div className={`w-10 h-6 rounded-full p-1 cursor-pointer transition-colors ${defaultChecked ? 'bg-cyan-600' : 'bg-slate-700'}`}>
                <div className={`w-4 h-4 bg-white rounded-full shadow-md transform transition-transform ${defaultChecked ? 'translate-x-4' : 'translate-x-0'}`} />
            </div>
        </div>
    );
}

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold tracking-tight neon-text text-white">Settings</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card title="System Configuration">
            <div className="space-y-2">
                <MockToggle label="Autonomous Mode" defaultChecked={true} />
                <MockToggle label="Debug Logging" />
                <MockToggle label="Auto-Retry Failed Posts" defaultChecked={true} />
            </div>
        </Card>

        <Card title="Notifications">
            <div className="space-y-2">
                <MockToggle label="Email Alerts" defaultChecked={true} />
                <MockToggle label="Slack Integration" />
                <MockToggle label="Mobile Push" defaultChecked={true} />
            </div>
        </Card>
        
        <Card title="API Keys" className="md:col-span-2">
            <div className="space-y-4">
                {['OpenAI API Key', 'Anthropic API Key', 'Replicate API Token'].map((key, i) => (
                    <div key={i} className="space-y-1">
                        <label className="text-xs text-slate-400">{key}</label>
                        <div className="flex gap-2">
                            <input type="password" value="sk-........................" disabled className="flex-1 bg-slate-950 border border-slate-800 rounded px-3 py-2 text-sm text-slate-500" />
                            <button className="px-3 py-2 bg-slate-800 text-slate-300 rounded hover:bg-slate-700 text-xs">Change</button>
                        </div>
                    </div>
                ))}
            </div>
        </Card>
      </div>
    </div>
  );
}
