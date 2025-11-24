import React from 'react';
import { ProjectState, Character } from '../types';
import { Button } from './ui/Button';
import { Lock, User, Wand2, RefreshCw, ShieldCheck } from 'lucide-react';

interface StepCastProps {
  state: ProjectState;
  onNext: () => void;
  onBack: () => void;
}

export const StepCast: React.FC<StepCastProps> = ({ state, onNext, onBack }) => {
  return (
    <div className="flex flex-col h-full max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-semibold text-white flex items-center gap-3">
            <Wand2 className="w-6 h-6 text-brand-yellow" />
            Cast & Consistency
          </h2>
          <p className="text-zinc-400 mt-1">Review detected characters to ensure consistent identity across generated scenes.</p>
        </div>
        <div className="flex gap-3">
            <Button variant="ghost" size="sm" className="text-zinc-400">
                <RefreshCw className="w-4 h-4 mr-2" />
                Rescan Script
            </Button>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 flex-1 overflow-y-auto p-1">
        {state.characters.map((char) => (
          <div 
            key={char.id} 
            className="group relative bg-brand-surface border border-brand-border rounded-2xl overflow-hidden hover:border-zinc-600 transition-all flex flex-col"
          >
            {/* Header / Lock Status */}
            <div className="absolute top-3 right-3 z-10">
                <div className="bg-black/60 backdrop-blur-md px-2 py-1 rounded-full flex items-center gap-1.5 border border-white/10">
                    {char.locked ? (
                        <>
                             <Lock className="w-3 h-3 text-brand-yellow" />
                             <span className="text-[10px] font-bold text-brand-yellow tracking-wide uppercase">Locked</span>
                        </>
                    ) : (
                         <span className="text-[10px] text-zinc-400">Unlocked</span>
                    )}
                </div>
            </div>

            {/* Avatar Image */}
            <div className="aspect-[4/5] w-full relative bg-zinc-800">
                <img 
                    src={char.avatarUrl} 
                    alt={char.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/90 via-black/50 to-transparent">
                     <h3 className="text-lg font-bold text-white">{char.name}</h3>
                     <div className="flex items-center gap-2 mt-1">
                         <span className="text-xs text-zinc-300 bg-white/10 px-2 py-0.5 rounded">{char.gender}</span>
                         <span className="text-xs text-zinc-300 bg-white/10 px-2 py-0.5 rounded">{char.ageLabel}</span>
                     </div>
                </div>
            </div>

            {/* Controls */}
            <div className="p-4 flex items-center justify-between bg-brand-surfaceHighlight border-t border-brand-border">
                <div className="flex items-center gap-2 text-xs text-zinc-500">
                    <ShieldCheck className="w-4 h-4 text-green-500" />
                    Seed #{Math.floor(Math.random() * 9000) + 1000}
                </div>
                <button className="text-xs font-medium text-brand-yellow hover:underline">
                    Edit Look
                </button>
            </div>
          </div>
        ))}

        {/* Add New Slot */}
        <button className="border-2 border-dashed border-brand-border rounded-2xl flex flex-col items-center justify-center gap-4 min-h-[300px] hover:border-zinc-500 hover:bg-white/5 transition-all group">
            <div className="w-12 h-12 rounded-full bg-brand-surface border border-brand-border flex items-center justify-center group-hover:border-brand-yellow transition-colors">
                <User className="w-6 h-6 text-zinc-400 group-hover:text-brand-yellow" />
            </div>
            <span className="text-sm font-medium text-zinc-400 group-hover:text-zinc-200">Add Character</span>
        </button>
      </div>

      {/* Navigation */}
      <div className="flex justify-end gap-4 mt-8 pt-6 border-t border-brand-border">
        <Button variant="ghost" onClick={onBack}>Back to Script</Button>
        <Button onClick={onNext} className="px-8">Generate Storyboard</Button>
      </div>
    </div>
  );
};