
import React, { useState } from 'react';
import { ProjectState, Step, AspectRatio, Character } from './types';
import { MOCK_SCRIPT, INITIAL_CHARACTERS, MOCK_SCENES_DATA } from './constants';
import { StepContent } from './components/StepContent';
import { StepCast } from './components/StepCast';
import { StepStoryboard } from './components/StepStoryboard';
import { Video, ChevronRight, Sparkles } from 'lucide-react';

const App: React.FC = () => {
  const [state, setState] = useState<ProjectState>({
    step: Step.CONTENT,
    script: MOCK_SCRIPT,
    aspectRatio: AspectRatio.LANDSCAPE,
    selectedStyleId: 'cyberpunk',
    voiceId: 'morgan',
    characters: [],
    scenes: [],
    isAnalyzingScript: false,
  });

  const updateState = (updates: Partial<ProjectState>) => {
    setState((prev) => ({ ...prev, ...updates }));
  };

  const handleContentNext = () => {
    // Mock AI Analysis
    updateState({ isAnalyzingScript: true });
    setTimeout(() => {
      updateState({
        step: Step.CAST,
        characters: INITIAL_CHARACTERS,
        isAnalyzingScript: false
      });
    }, 1500);
  };

  const handleCastNext = () => {
    // Mock Scene Generation
    updateState({
        step: Step.STORYBOARD,
        scenes: MOCK_SCENES_DATA
    });
  };

  return (
    <div className="min-h-screen bg-brand-bg text-zinc-100 font-sans selection:bg-brand-yellow selection:text-black flex flex-col">
      
      {/* Global Navbar */}
      <header className="h-16 border-b border-brand-border bg-brand-surface/50 backdrop-blur-lg flex items-center justify-between px-6 sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-brand-yellow rounded-lg flex items-center justify-center">
            <Video className="w-5 h-5 text-black" />
          </div>
          <span className="font-bold text-lg tracking-tight">MagicLight<span className="text-brand-yellow">.clone</span></span>
        </div>

        {/* Progress Stepper */}
        <div className="hidden md:flex items-center gap-2">
          {[Step.CONTENT, Step.CAST, Step.STORYBOARD].map((step, idx, arr) => {
            const isActive = state.step === step;
            const isPast = arr.indexOf(state.step) > idx;
            return (
              <div key={step} className="flex items-center">
                <div 
                  className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                    isActive 
                      ? 'bg-zinc-100 text-black' 
                      : isPast 
                        ? 'text-zinc-400 bg-zinc-800' 
                        : 'text-zinc-600'
                  }`}
                >
                  {step}
                </div>
                {idx < arr.length - 1 && <ChevronRight className="w-3 h-3 text-zinc-700 mx-2" />}
              </div>
            );
          })}
        </div>

        {/* User Profile */}
        <div className="flex items-center gap-3">
          <div className="bg-brand-yellow/10 border border-brand-yellow/20 text-brand-yellow px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
            <Sparkles className="w-3 h-3" />
            320 Credits
          </div>
          <div className="w-8 h-8 rounded-full bg-zinc-800 border border-zinc-700 overflow-hidden">
            <img src="https://picsum.photos/id/64/100/100" alt="User" />
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 p-4 md:p-6 max-w-[1600px] mx-auto w-full h-[calc(100vh-64px)]">
        
        {state.step === Step.CONTENT && (
          <StepContent 
            state={state} 
            updateState={updateState} 
            onNext={handleContentNext} 
          />
        )}

        {state.step === Step.CAST && (
          <StepCast 
            state={state} 
            onNext={handleCastNext}
            onBack={() => updateState({ step: Step.CONTENT })}
          />
        )}

        {state.step === Step.STORYBOARD && (
          <StepStoryboard 
            state={state} 
            updateState={updateState}
          />
        )}

      </main>
    </div>
  );
};

export default App;
