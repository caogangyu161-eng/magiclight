
import React, { useState, useEffect } from 'react';
import { STYLES, VOICES } from '../constants';
import { ProjectState, AspectRatio } from '../types';
import { Button } from './ui/Button';
import { 
  Wand2, 
  Clock, 
  Clapperboard, 
  Mic, 
  MonitorPlay, 
  Smartphone,
  Check,
  Sparkles,
  Coins
} from 'lucide-react';

interface StepContentProps {
  state: ProjectState;
  updateState: (updates: Partial<ProjectState>) => void;
  onNext: () => void;
}

export const StepContent: React.FC<StepContentProps> = ({ state, updateState, onNext }) => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [isEnhancing, setIsEnhancing] = useState(false);

  // Derived metrics
  const charCount = state.script.length;
  const estimatedDuration = Math.ceil(charCount / 15); // ~15 chars per second approx
  const sceneCount = charCount > 50 ? 'Auto' : '-';

  const filteredStyles = activeCategory === 'All' 
    ? STYLES 
    : STYLES.filter(s => s.category === activeCategory);

  const handleEnhanceScript = () => {
    setIsEnhancing(true);
    setTimeout(() => {
      const enhancements = [
        " The neon lights flickered ominously above.",
        " A cold wind swept through the alleyway.",
        " Shadows danced across the walls like silent specters."
      ];
      const randomAdd = enhancements[Math.floor(Math.random() * enhancements.length)];
      updateState({ script: state.script + randomAdd });
      setIsEnhancing(false);
    }, 800);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-full">
      
      {/* ================= LEFT: SMART SCRIPT EDITOR ================= */}
      <div className="lg:col-span-7 flex flex-col h-full gap-4">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-white flex items-center gap-3">
            <div className="p-2 bg-zinc-800 rounded-lg border border-zinc-700">
               <Clapperboard className="w-5 h-5 text-brand-yellow" />
            </div>
            Smart Script Editor
          </h2>
        </div>

        {/* Main Editor Container */}
        <div className="flex-1 relative group flex flex-col">
          <div className="absolute inset-0 bg-gradient-to-b from-brand-surface to-[#0f0f0f] rounded-2xl border border-white/10 transition-all duration-300 group-focus-within:ring-2 group-focus-within:ring-brand-yellow/30 group-focus-within:border-brand-yellow/50"></div>
          
          {/* Textarea */}
          <textarea
            className="relative z-10 w-full h-full bg-transparent rounded-2xl p-8 text-zinc-100 placeholder-zinc-600 resize-none text-lg leading-8 font-light selection:bg-brand-yellow selection:text-black outline-none"
            placeholder="Describe your story scene by scene, or paste a script here. AI will handle the visualization, pacing, and shot composition..."
            value={state.script}
            onChange={(e) => updateState({ script: e.target.value })}
            spellCheck={false}
          />

          {/* Floating AI Enhance Button */}
          <div className="absolute bottom-6 right-6 z-20">
            <button 
              onClick={handleEnhanceScript}
              disabled={isEnhancing || state.script.length === 0}
              className="flex items-center gap-2 bg-brand-surfaceHighlight/80 backdrop-blur-md border border-brand-yellow/30 text-brand-yellow hover:bg-brand-yellow hover:text-black px-4 py-2 rounded-full text-xs font-bold transition-all shadow-lg transform hover:scale-105 disabled:opacity-50 disabled:hover:scale-100"
            >
              {isEnhancing ? <Sparkles className="w-3 h-3 animate-spin" /> : <Wand2 className="w-3 h-3" />}
              {isEnhancing ? 'Enhancing...' : 'AI Enhance'}
            </button>
          </div>
        </div>

        {/* Live Metadata Footer */}
        <div className="flex items-center gap-6 px-4 py-3 bg-brand-surface border border-brand-border rounded-xl text-xs font-medium text-zinc-400">
          <div className="flex items-center gap-2">
             <span className="w-2 h-2 rounded-full bg-brand-yellow animate-pulse"></span>
             Live Metrics
          </div>
          <div className="h-4 w-px bg-zinc-700"></div>
          <div className="flex items-center gap-2">
            <span>Chars:</span>
            <span className="text-zinc-200 font-mono">{charCount}</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="w-3 h-3" />
            <span>Est. Duration:</span>
            <span className="text-brand-yellow font-mono">~{estimatedDuration}s</span>
          </div>
          <div className="flex items-center gap-2">
            <Clapperboard className="w-3 h-3" />
            <span>Scenes:</span>
            <span className="text-zinc-200">{sceneCount}</span>
          </div>
        </div>
      </div>


      {/* ================= RIGHT: VISUAL & CONFIG HUB ================= */}
      <div className="lg:col-span-5 flex flex-col h-full bg-brand-surface/30 border-l border-brand-border lg:bg-transparent lg:border-none overflow-hidden">
        <div className="flex-1 overflow-y-auto pr-2 space-y-8 lg:pl-4">
          
          {/* 1. Aspect Ratio - Enhanced Cards */}
          <div className="space-y-3">
            <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider flex items-center gap-2">
              <MonitorPlay className="w-3 h-3" />
              Aspect Ratio
            </label>
            <div className="grid grid-cols-2 gap-3">
              {[
                { 
                  id: AspectRatio.LANDSCAPE, 
                  label: '16:9 Cinematic', 
                  sub: 'Best for YouTube', 
                  icon: <MonitorPlay className="w-5 h-5 mb-2" /> 
                },
                { 
                  id: AspectRatio.PORTRAIT, 
                  label: '9:16 Social', 
                  sub: 'Best for TikTok', 
                  icon: <Smartphone className="w-5 h-5 mb-2" /> 
                }
              ].map((option) => {
                const isSelected = state.aspectRatio === option.id;
                return (
                  <button
                    key={option.id}
                    onClick={() => updateState({ aspectRatio: option.id })}
                    className={`relative p-4 rounded-xl border text-left transition-all duration-200 group ${
                      isSelected
                        ? 'bg-brand-yellow/10 border-brand-yellow text-white'
                        : 'bg-brand-surface border-brand-border text-zinc-400 hover:border-zinc-600 hover:bg-white/5'
                    }`}
                  >
                    {isSelected && (
                        <div className="absolute top-2 right-2 bg-brand-yellow text-black rounded-full p-0.5">
                            <Check className="w-3 h-3" />
                        </div>
                    )}
                    <div className={isSelected ? 'text-brand-yellow' : 'text-zinc-500 group-hover:text-zinc-300'}>
                        {option.icon}
                    </div>
                    <div className="font-semibold text-sm">{option.label}</div>
                    <div className="text-[10px] opacity-60 mt-1">{option.sub}</div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. Visual Style - Immersive Grid */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider flex items-center gap-2">
                <Wand2 className="w-3 h-3" />
                Visual Style
              </label>
              {/* Filter Tabs */}
              <div className="flex gap-1 bg-brand-surface p-0.5 rounded-lg border border-brand-border">
                {['All', '3D', 'Realistic', 'Anime'].map(cat => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-2 py-1 text-[10px] font-medium rounded-md transition-colors ${
                      activeCategory === cat 
                        ? 'bg-zinc-700 text-white shadow-sm' 
                        : 'text-zinc-500 hover:text-zinc-300'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              {filteredStyles.map((style) => {
                 const isSelected = state.selectedStyleId === style.id;
                 return (
                  <button
                    key={style.id}
                    onClick={() => updateState({ selectedStyleId: style.id })}
                    className={`group relative aspect-square rounded-xl overflow-hidden border-2 transition-all duration-300 ${
                      isSelected
                        ? 'border-brand-yellow shadow-[0_0_10px_rgba(255,215,0,0.2)] scale-105 z-10'
                        : 'border-transparent hover:border-zinc-600 hover:scale-105 hover:z-10'
                    }`}
                  >
                    <img 
                      src={style.imageUrl} 
                      alt={style.name} 
                      className={`w-full h-full object-cover transition-all duration-500 ${isSelected ? 'brightness-110' : 'brightness-75 group-hover:brightness-100'}`} 
                    />
                    {isSelected && (
                        <div className="absolute inset-0 bg-brand-yellow/20 backdrop-blur-[1px] flex items-center justify-center">
                            <div className="bg-brand-yellow text-black rounded-full p-1 shadow-lg">
                                <Check className="w-4 h-4" />
                            </div>
                        </div>
                    )}
                    <div className="absolute inset-x-0 bottom-0 p-2 bg-gradient-to-t from-black/90 via-black/50 to-transparent">
                      <span className={`text-[10px] font-bold truncate block ${isSelected ? 'text-brand-yellow' : 'text-white'}`}>
                        {style.name}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. Voice & Narrator (New Module) */}
          <div className="space-y-3">
            <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider flex items-center gap-2">
              <Mic className="w-3 h-3" />
              Voiceover
            </label>
            <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-zinc-800">
                {VOICES.map((voice) => {
                    const isSelected = state.voiceId === voice.id;
                    return (
                        <button 
                            key={voice.id}
                            onClick={() => updateState({ voiceId: voice.id })}
                            className="flex flex-col items-center gap-2 min-w-[60px] group"
                        >
                            <div className={`relative w-12 h-12 rounded-full p-0.5 transition-all duration-300 ${isSelected ? 'bg-brand-yellow scale-110' : 'bg-zinc-800 group-hover:bg-zinc-600'}`}>
                                <img 
                                    src={voice.avatarUrl} 
                                    className="w-full h-full rounded-full object-cover border-2 border-black" 
                                />
                                {isSelected && (
                                    <div className="absolute -bottom-1 -right-1 bg-brand-yellow text-black text-[8px] font-bold px-1 rounded-full border border-black">
                                        ON
                                    </div>
                                )}
                            </div>
                            <div className="text-center">
                                <div className={`text-[10px] font-bold ${isSelected ? 'text-brand-yellow' : 'text-zinc-300'}`}>{voice.name}</div>
                                <div className="text-[9px] text-zinc-600">{voice.label}</div>
                            </div>
                        </button>
                    );
                })}
            </div>
          </div>

        </div>

        {/* ================= BOTTOM ACTIONS ================= */}
        <div className="mt-4 pt-4 border-t border-brand-border lg:pl-4">
            <div className="flex items-center justify-between mb-3">
                 <span className="text-xs text-zinc-500">Total Cost</span>
                 <div className="flex items-center gap-1 text-xs font-bold text-brand-yellow">
                     <Coins className="w-3 h-3" />
                     15 Credits
                 </div>
            </div>
            <Button 
                className="w-full py-4 text-base shadow-lg shadow-brand-yellow/10" 
                onClick={onNext}
                disabled={charCount < 50 || state.isAnalyzingScript}
                isLoading={state.isAnalyzingScript}
            >
                {state.isAnalyzingScript ? 'Analyzing Script...' : 'Next: Cast & Consistency'}
            </Button>
            <p className="text-center text-[10px] text-zinc-600 mt-3">
                AI will detect characters, scenes, and suggest visual consistency.
            </p>
        </div>
      </div>

    </div>
  );
};
