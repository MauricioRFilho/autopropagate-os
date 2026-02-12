"use client";

import { Card } from "@/components/ui/Card";
import { BrainCircuit, Save, Play } from "lucide-react";

export default function BrainPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold tracking-tight neon-text text-white">The Brain</h2>
        <div className="flex gap-2">
            <button className="px-4 py-2 bg-slate-800 text-slate-300 border border-slate-700 rounded-lg hover:bg-slate-700 transition-all flex items-center gap-2">
                <Save size={16} /> Save Prompts
            </button>
            <button className="px-4 py-2 bg-purple-600/20 text-purple-400 border border-purple-500/50 rounded-lg hover:bg-purple-600/30 transition-all flex items-center gap-2">
                <Play size={16} /> Run Generation
            </button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <Card className="col-span-2 min-h-[500px]" title="Prompt Engineering Console">
            <div className="space-y-4">
                <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-400">Context / System Role</label>
                    <textarea 
                        className="w-full h-32 bg-slate-950/50 border border-slate-800 rounded-lg p-4 text-slate-300 focus:outline-none focus:border-cyan-500/50 transition-colors"
                        defaultValue="You are a viral content strategist for a futuristic tech brand. Your tone is witty, authoritative, and slightly cyberpunk."
                    />
                </div>
                
                <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-400">Task Template</label>
                    <textarea 
                        className="w-full h-64 bg-slate-950/50 border border-slate-800 rounded-lg p-4 text-slate-300 focus:outline-none focus:border-cyan-500/50 transition-colors font-mono text-sm"
                        defaultValue={`Action: Generate {{platform}} content\nProduct: {{product_name}}\n\nSpecific constraints:\n- Use {{emoji_count}} emojis\n- Hook in the first 3 seconds\n- Call to action: {{cta_type}}`}
                    />
                </div>
            </div>
        </Card>

        <div className="space-y-6">
            <Card title="Active Memories">
                <div className="space-y-3">
                    {['Brand Voice: Cyberpunk', 'Target Audience: Gen Z Tech', 'Key Value: Automation'].map((tag, i) => (
                        <div key={i} className="flex items-center gap-2 p-2 bg-slate-900/50 rounded border border-slate-800">
                            <BrainCircuit size={14} className="text-purple-400" />
                            <span className="text-sm text-slate-300">{tag}</span>
                        </div>
                    ))}
                </div>
            </Card>

            <Card title="Model Configuration">
                <div className="space-y-4">
                    <div className="flex justify-between items-center">
                        <span className="text-sm text-slate-400">Model</span>
                        <select className="bg-slate-900 border border-slate-800 rounded px-2 py-1 text-xs text-slate-300">
                            <option>Claude 3.5 Sonnet</option>
                            <option>Gemini 1.5 Pro</option>
                            <option>GPT-4o</option>
                        </select>
                    </div>
                    <div className="flex justify-between items-center">
                        <span className="text-sm text-slate-400">Temperature</span>
                        <input type="range" className="accent-cyan-500 w-24" defaultValue="0.7" max="1" step="0.1" />
                    </div>
                </div>
            </Card>
        </div>
      </div>
    </div>
  );
}
