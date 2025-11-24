import React, { useState, useEffect, useRef } from 'react';
import { ProjectState, Scene } from '../types';
import { Button } from './ui/Button';
import { 
  Play, 
  Wand2, 
  Eraser, 
  Shirt, 
  Smile, 
  Video, 
  Image as ImageIcon, 
  Download, 
  ChevronRight, 
  MoreHorizontal, 
  Sparkles 
} from 'lucide-react';

interface StepStoryboardProps {
  state: ProjectState;
  updateState: (updates: Partial<ProjectState>) => void;
}

export const StepStoryboard: React.FC<StepStoryboardProps> = ({ state, updateState }) => {
  const [selectedSceneId, setSelectedSceneId] = useState<string>(state.scenes[0]?.id || '');
  const [isRegenerating, setIsRegenerating] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  
  const activeScene = state.scenes.find(s => s.id === selectedSceneId) || state.scenes[0];
  const messageTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showToast = (msg: string, duration = 3000) => {
    if (messageTimeoutRef.current) clearTimeout(messageTimeoutRef.current);
    setMessage(msg);
    messageTimeoutRef.current = setTimeout(() => setMessage(null), duration);
  };

  const handleRegenerate = () => {
    if (!activeScene) return;
    setIsRegenerating(true);
    showToast("Generating with Nano Banana (Gemini Flash Image)...", 2500);

    setTimeout(() => {
      setIsRegenerating(false);
      const newUrl = `https://picsum.photos/seed/${Date.now()}/800/450`;
      
      const updatedScenes = state.scenes.map(s => 
        s.id === activeScene.id ? { ...s, imageUrl: newUrl, status: 'generated' as const } : s
      );
      updateState({ scenes: updatedScenes });
      showToast("Image Refreshed!");
    }, 2500);
  };

  const handleAnimate = () => {
    if (!activeScene) return;
    setIsAnimating(true);
    showToast("Synthesizing video with Veo 3.1...", 4000);

    const updatedScenes = state.scenes.map(s => 
        s.id === activeScene.id ? { ...s, status: 'animating' as const } : s
    );
    updateState({ scenes: updatedScenes });

    setTimeout(() => {
        setIsAnimating(false);
        const finalScenes = state.scenes.map(s => 
            s.id === activeScene.id ? { ...s, status: 'animated' as const } : s
        );
        updateState({ scenes: finalScenes });
        showToast("Video Generated!");
    }, 4000);
  };

  // Highlight variables in prompt (starting with @)
  const renderPrompt = (text: string) => {
    const parts = text.split(/(@\w+)/g);
    return (
        <div className="text-sm leading-relaxed text-zinc-300">
            {parts.map((part, i) => 
                part.startsWith('@') ? (
                    <span key={i} className="bg-brand-yellow/20 text-brand-yellow px-1 rounded font-medium">{part}</span>
                ) : (
                    <span key={i}>{part}</span>
                )
            )}
        </div>
    );
  };

  if (!activeScene) return <div className="flex items-center justify-center h-full">No scenes generated.</div>;

  return (
    <div className="flex h-[calc(100vh-140px)] bg-black border border-brand-border rounded-xl overflow-hidden relative">
      
      {/* Toast Notification */}
      {message && (
        <div className="absolute top-6 left-1/2 -translate-x-1/2 z-50 bg-brand-surfaceHighlight border border-brand-yellow/50 text-brand-yellow px-4 py-2 rounded-full shadow-2xl flex items-center gap-2 animate-pulse-fast">
            <Sparkles className="w-4 h-4" />
            <span className="text-xs font-bold tracking-wide">{message}</span>
        </div>
      )}

      {/* Left Sidebar: Scene List */}
      <div className="w-40 bg-brand-surface border-r border-brand-border flex flex-col overflow-y-auto no-scrollbar">
        {state.scenes.map((scene) => (
          <div 
            key={scene.id}
            onClick={() => setSelectedSceneId(scene.id)}
            className={`p-3 cursor-pointer border-l-4 transition-all hover:bg-white/5 ${
              selectedSceneId === scene.id 
                ? 'border-brand-yellow bg-white/5' 
                : 'border-transparent opacity-60 hover:opacity-100'
            }`}
          >
            <div className="relative aspect-video rounded bg-zinc-800 mb-2 overflow-hidden border border-zinc-700">
              <img src={scene.imageUrl} className="w-full h-full object-cover" />
              <div className="absolute bottom-1 right-1 bg-black/70 px-1 rounded text-[8px] font-mono text-white">
                {scene.index.toString().padStart(2, '0')}
              </div>
              {scene.status === 'animated' && (
                <div className="absolute top-1 right-1 bg-brand-yellow text-black p-0.5 rounded-full">
                   <Video className="w-3 h-3" />
                </div>
              )}
            </div>
            <p className="text-[10px] text-zinc-400 line-clamp-2 leading-tight">
              {scene.description}
            </p>
          </div>
        ))}
      </div>

      {/* Center: Canvas */}
      <div className="flex-1 bg-[#0A0A0A] relative flex flex-col">
        {/* Canvas Area */}
        <div className="flex-1 flex items-center justify-center p-8 overflow-hidden relative">
            <div className="relative shadow-2xl group max-w-full max-h-full aspect-video">
                <img 
                    src={activeScene.imageUrl} 
                    className={`w-full h-full object-contain rounded-lg border border-zinc-800 ${isRegenerating ? 'blur-sm opacity-50' : ''}`} 
                />
                
                {/* Loading Overlay */}
                {(isRegenerating || isAnimating) && (
                    <div className="absolute inset-0 flex items-center justify-center">
                         <div className="w-12 h-12 border-4 border-brand-yellow border-t-transparent rounded-full animate-spin"></div>
                    </div>
                )}

                {/* Play Button Overlay for animated scenes */}
                {activeScene.status === 'animated' && !isAnimating && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/40 transition-colors cursor-pointer">
                        <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/30 hover:scale-110 transition-transform">
                            <Play className="w-8 h-8 text-white fill-current ml-1" />
                        </div>
                    </div>
                )}
            </div>

            {/* Floating Toolbar */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 bg-zinc-900/90 backdrop-blur-md border border-zinc-700 rounded-full px-4 py-2 flex items-center gap-1 shadow-2xl">
                <ToolbarBtn icon={<Shirt className="w-4 h-4" />} label="Outfit" />
                <ToolbarBtn icon={<Eraser className="w-4 h-4" />} label="Remove" />
                <ToolbarBtn icon={<Smile className="w-4 h-4" />} label="Face" />
                <div className="w-px h-4 bg-zinc-700 mx-1"></div>
                <ToolbarBtn icon={<Video className="w-4 h-4" />} label="Camera" />
                <ToolbarBtn icon={<Download className="w-4 h-4" />} label="Export" />
            </div>
        </div>

        {/* Bottom Timeline Strip (Visual Only) */}
        <div className="h-12 bg-brand-surface border-t border-brand-border flex items-center px-4 gap-1 overflow-hidden">
             <span className="text-[10px] text-zinc-500 font-mono mr-2">00:00:00</span>
             {state.scenes.map((_, i) => (
                 <div key={i} className={`h-8 rounded w-16 ${i + 1 === activeScene.index ? 'bg-brand-yellow/20 border border-brand-yellow/50' : 'bg-zinc-800 border border-zinc-700'}`}></div>
             ))}
        </div>
      </div>

      {/* Right Sidebar: Controls */}
      <div className="w-80 bg-brand-surface border-l border-brand-border flex flex-col">
        
        {/* Header */}
        <div className="p-4 border-b border-brand-border flex justify-between items-center">
             <h3 className="font-medium text-zinc-200">Scene {activeScene.index}</h3>
             <Button variant="icon" size="sm"><MoreHorizontal className="w-4 h-4" /></Button>
        </div>

        <div className="p-5 space-y-6 overflow-y-auto flex-1">
            {/* Prompt Editor */}
            <div className="space-y-2">
                <div className="flex justify-between items-center">
                    <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Prompt</label>
                    <span className="text-[10px] text-brand-yellow bg-brand-yellow/10 px-1.5 py-0.5 rounded">Nano Banana</span>
                </div>
                <div className="bg-black/30 rounded-lg p-3 border border-zinc-800 min-h-[100px]">
                    {renderPrompt(activeScene.prompt)}
                </div>
                <Button 
                    variant="secondary" 
                    className="w-full mt-2 gap-2" 
                    size="sm"
                    onClick={handleRegenerate}
                    disabled={isRegenerating || isAnimating}
                >
                    <Wand2 className="w-3 h-3" />
                    Re-generate Image
                </Button>
            </div>

            {/* Negative Prompt */}
            <div className="space-y-2">
                <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Negative Prompt</label>
                <textarea 
                    className="w-full bg-black/30 rounded-lg p-3 border border-zinc-800 text-xs text-zinc-400 resize-none h-20 focus:outline-none focus:border-zinc-600"
                    defaultValue="blur, distortion, low quality, bad anatomy, text, watermark"
                />
            </div>

            {/* Motion Settings */}
            <div className="space-y-3 pt-4 border-t border-brand-border">
                <div className="flex justify-between items-center">
                    <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Motion (Veo 3.1)</label>
                </div>
                <div className="grid grid-cols-3 gap-2">
                    {['Low', 'Med', 'High'].map((lvl) => (
                        <button key={lvl} className="bg-zinc-800 border border-zinc-700 hover:bg-zinc-700 text-xs py-1.5 rounded text-zinc-300">
                            {lvl}
                        </button>
                    ))}
                </div>
            </div>
        </div>

        {/* Main Action */}
        <div className="p-4 border-t border-brand-border bg-brand-surfaceHighlight/30">
            <Button 
                className="w-full py-3 text-sm font-bold flex items-center justify-center gap-2" 
                onClick={handleAnimate}
                disabled={activeScene.status === 'animated' || isAnimating || isRegenerating}
            >
                {activeScene.status === 'animated' ? (
                    <>
                        <Play className="w-4 h-4 fill-current" /> Preview Video
                    </>
                ) : (
                    <>
                        <Video className="w-4 h-4" /> Animate Scene
                    </>
                )}
            </Button>
        </div>

      </div>
    </div>
  );
};

// Helper for toolbar buttons
const ToolbarBtn = ({ icon, label }: { icon: React.ReactNode, label: string }) => (
    <button className="flex flex-col items-center justify-center gap-1 w-12 h-12 rounded-lg hover:bg-white/10 text-zinc-400 hover:text-white transition-colors group">
        <div className="group-hover:text-brand-yellow transition-colors">{icon}</div>
        <span className="text-[9px] font-medium">{label}</span>
    </button>
);