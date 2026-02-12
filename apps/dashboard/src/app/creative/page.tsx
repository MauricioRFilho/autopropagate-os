"use client";

import { Card } from "@/components/ui/Card";
import { Image as ImageIcon, Video, Layers, Download } from "lucide-react";

const assets = [
  { type: 'video', name: 'viral_hook_v2.mp4', status: 'ready', color: 'bg-rose-500' },
  { type: 'image', name: 'product_showcase_01.png', status: 'ready', color: 'bg-blue-500' },
  { type: 'video', name: 'story_draft_04.mp4', status: 'processing', color: 'bg-amber-500' },
  { type: 'image', name: 'thumbnail_variant_A.jpg', status: 'ready', color: 'bg-blue-500' },
  { type: 'video', name: 'reels_export_final.mp4', status: 'ready', color: 'bg-rose-500' },
  { type: 'image', name: 'background_texture.png', status: 'queued', color: 'bg-slate-500' },
];

export default function CreativePage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold tracking-tight neon-text text-white">Creative Studio</h2>
        <div className="flex gap-2">
            <button className="px-4 py-2 bg-pink-600/20 text-pink-400 border border-pink-500/50 rounded-lg hover:bg-pink-600/30 transition-all flex items-center gap-2">
                <Layers size={16} /> Bulk Processing
            </button>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {assets.map((asset, i) => (
            <Card key={i} className="group relative aspect-square flex flex-col items-center justify-center p-0 overflow-hidden cursor-pointer hover:border-cyan-500/50 transition-colors">
                <div className="absolute inset-0 bg-slate-900/50 z-0" />
                <div className={`w-16 h-16 rounded-full ${asset.color}/20 flex items-center justify-center mb-4 relative z-10 group-hover:scale-110 transition-transform`}>
                    {asset.type === 'video' ? <Video className={asset.color.replace('bg-', 'text-')} /> : <ImageIcon className={asset.color.replace('bg-', 'text-')} />}
                </div>
                <h4 className="text-sm font-medium text-slate-300 relative z-10">{asset.name}</h4>
                <span className={`text-xs mt-2 px-2 py-0.5 rounded-full bg-slate-950 border border-slate-800 relative z-10 ${asset.status === 'processing' ? 'text-amber-400 animate-pulse' : 'text-emerald-400'}`}>
                    {asset.status}
                </span>

                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center z-20 backdrop-blur-sm">
                    <button className="flex items-center gap-2 text-white bg-white/10 px-4 py-2 rounded-lg hover:bg-white/20">
                        <Download size={16} /> Download
                    </button>
                </div>
            </Card>
        ))}
      </div>
    </div>
  );
}
