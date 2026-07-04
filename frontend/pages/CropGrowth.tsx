
import React, { useState } from 'react';
import { GROWTH_GUIDE } from '../constants';
import { CropType } from '../types';
import { 
  Calendar, 
  ChevronDown,
  Droplets, 
  Bug, 
  FlaskConical, 
  ShieldAlert, 
  Layers,
  Sparkles,
  ChevronRight
} from 'lucide-react';

interface CropGrowthProps {
  crop?: CropType;
  onNavigate: (page: string, params?: any) => void;
}

const CROP_BUTTONS: { id: CropType, icon: string, label: string }[] = [
  { id: 'tomato', icon: '🍅', label: 'Tomato' },
  { id: 'pomegranate', icon: '🍎', label: 'Pomegranate' },
  { id: 'grapes', icon: '🍇', label: 'Grapes' },
  { id: 'chilli', icon: '🌶️', label: 'Chilli' },
  { id: 'cotton', icon: '☁️', label: 'Cotton' },
  { id: 'rice', icon: '🍚', label: 'Rice' },
  { id: 'wheat', icon: '🌾', label: 'Wheat' },
  { id: 'potato', icon: '🥔', label: 'Potato' },
];

export const CropGrowth: React.FC<CropGrowthProps> = ({ crop: initialCrop, onNavigate }) => {
  const [crop, setCrop] = useState<CropType>(initialCrop || 'tomato');
  // Initialize with null so all phases are initially closed
  const [expandedPhase, setExpandedPhase] = useState<number | null>(null);
  const stages = GROWTH_GUIDE[crop];

  const togglePhase = (idx: number) => {
    setExpandedPhase(expandedPhase === idx ? null : idx);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <div className="mb-16 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-50 text-emerald-600 rounded-full text-xs font-black uppercase tracking-widest mb-4">
          <Sparkles className="w-3 h-3" />
          Cultivation Blueprint
        </div>
        <h1 className="text-5xl font-black text-stone-900 mb-6 capitalize tracking-tight">{crop} Growth Roadmap</h1>
        <p className="text-lg text-stone-500 max-w-2xl mx-auto leading-relaxed">
          Interactive phase-by-phase professional guide. Click on a phase to expand detailed care protocols and pest management.
        </p>
        
        <div className="flex flex-wrap justify-center gap-3 mt-10">
          {CROP_BUTTONS.map((btn) => (
            <button 
              key={btn.id}
              onClick={() => { setCrop(btn.id); setExpandedPhase(null); }}
              className={`px-5 py-3 rounded-2xl font-black uppercase tracking-widest text-[9px] transition-all flex items-center gap-2 ${crop === btn.id ? 'bg-emerald-600 text-white shadow-xl shadow-emerald-100 ring-4 ring-emerald-50' : 'bg-white border border-stone-200 text-stone-400 hover:border-emerald-300'}`}
            >
              <span className="text-base">{btn.icon}</span> {btn.label}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-6 relative">
        {stages.map((s, idx) => {
          const isExpanded = expandedPhase === idx;
          return (
            <div 
              key={idx} 
              className={`group bg-white rounded-[2.5rem] border transition-all duration-500 overflow-hidden ${isExpanded ? 'border-emerald-200 shadow-2xl ring-1 ring-emerald-50' : 'border-stone-100 shadow-sm hover:border-stone-200 hover:shadow-md'}`}
            >
              {/* Accordion Header */}
              <button 
                onClick={() => togglePhase(idx)}
                className="w-full text-left p-6 md:p-10 flex items-center justify-between gap-6 outline-none"
              >
                <div className="flex items-center gap-6 md:gap-8">
                  <div className={`flex-shrink-0 w-16 h-16 rounded-3xl flex items-center justify-center transition-all duration-500 ${isExpanded ? 'bg-emerald-600 text-white scale-110 rotate-6 shadow-lg' : 'bg-stone-50 text-stone-400 group-hover:bg-emerald-50 group-hover:text-emerald-500'}`}>
                    <span className="font-black text-2xl">{idx + 1}</span>
                  </div>
                  <div>
                    <h3 className={`text-xl md:text-2xl font-black tracking-tight transition-colors duration-500 ${isExpanded ? 'text-stone-900' : 'text-stone-700 group-hover:text-stone-900'}`}>{s.stage}</h3>
                    <div className="flex items-center gap-3 text-emerald-600 font-bold text-[10px] uppercase tracking-widest mt-1.5">
                      <Calendar className="w-3.5 h-3.5" />
                      Timeline: {s.duration}
                    </div>
                  </div>
                </div>
                <div className={`w-10 h-10 rounded-full flex items-center justify-center border transition-all duration-500 ${isExpanded ? 'bg-stone-900 border-stone-900 text-white rotate-180' : 'border-stone-100 text-stone-400'}`}>
                  <ChevronDown className="w-5 h-5" />
                </div>
              </button>

              {/* Animated Content */}
              <div className={`transition-all duration-500 ease-in-out ${isExpanded ? 'max-h-[1000px] opacity-100' : 'max-h-0 opacity-0 pointer-events-none'}`}>
                <div className="px-6 md:px-10 pb-10 border-t border-stone-50 pt-8">
                  <div className={`transform transition-all duration-700 delay-100 ${isExpanded ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}>
                    <p className="text-stone-500 mb-8 leading-relaxed font-medium text-lg max-w-3xl">{s.description}</p>
                    
                    <div className="grid md:grid-cols-3 gap-6">
                      {/* Core Care Section */}
                      <div className={`bg-stone-50/50 p-6 rounded-3xl border border-stone-100 transition-all duration-700 delay-200 transform ${isExpanded ? 'scale-100' : 'scale-95'}`}>
                        <h4 className="text-[10px] font-black text-stone-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                          <Droplets className="w-4 h-4 text-emerald-500" />
                          Vital Care Protocol
                        </h4>
                        <p className="text-stone-800 text-sm font-bold leading-relaxed">{s.care}</p>
                      </div>

                      {/* Threat Monitor Section */}
                      <div className={`bg-red-50/30 p-6 rounded-3xl border border-red-50 transition-all duration-700 delay-300 transform ${isExpanded ? 'scale-100' : 'scale-95'}`}>
                        <h4 className="text-[10px] font-black text-red-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                          <Bug className="w-4 h-4 text-red-500" />
                          Insect Threats
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {s.insects.map((insect, i) => (
                            <span key={i} className="px-3 py-1 bg-white border border-red-100 text-red-700 text-[10px] font-black rounded-lg uppercase tracking-tight">
                              {insect}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Recommended Chem Section */}
                      <div className={`bg-emerald-50/30 p-6 rounded-3xl border border-emerald-50 transition-all duration-700 delay-400 transform ${isExpanded ? 'scale-100' : 'scale-95'}`}>
                        <h4 className="text-[10px] font-black text-emerald-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                          <FlaskConical className="w-4 h-4 text-emerald-600" />
                          Linked Pesticides
                        </h4>
                        <div className="space-y-2">
                          {s.pesticides.map((pest, i) => (
                            <div key={i} className="flex items-center gap-2 text-stone-700 text-[11px] font-bold">
                              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div>
                              {pest}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Pro-Tip Bar */}
                    <div className="mt-8 flex items-center gap-4 p-4 bg-stone-900 rounded-2xl text-white">
                      <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center flex-shrink-0">
                        <ShieldAlert className="w-5 h-5 text-emerald-400" />
                      </div>
                      <div>
                        <p className="text-[9px] font-black uppercase tracking-[0.2em] text-stone-400">Critical Requirement</p>
                        <p className="text-xs font-medium text-emerald-50">Always cross-verify pesticide compatibility with current weather conditions.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      
      {/* Bottom CTA */}
      <div className="mt-20 p-12 bg-white border border-stone-200 rounded-[3rem] text-center shadow-2xl relative overflow-hidden group">
        <div className="absolute inset-0 bg-emerald-600 translate-y-full group-hover:translate-y-0 transition-transform duration-700"></div>
        <div className="relative z-10 transition-colors duration-700 group-hover:text-white">
          <Layers className="w-12 h-12 mx-auto mb-6 text-emerald-600 group-hover:text-white transition-colors" />
          <h2 className="text-3xl font-black mb-4 tracking-tight">Found a specific problem?</h2>
          <p className="text-stone-500 group-hover:text-emerald-100 mb-8 max-w-lg mx-auto font-medium transition-colors">
            Our AI can identify over 12 specific diseases for each crop in real-time. Use the recognition tool for an instant technical sheet.
          </p>
          <div className="flex justify-center gap-4">
            <button 
              onClick={() => onNavigate('detect', { crop })}
              className="bg-stone-900 text-white group-hover:bg-white group-hover:text-emerald-700 px-8 py-4 rounded-2xl font-black uppercase tracking-widest text-[10px] transition-all shadow-xl flex items-center gap-2"
            >
              Launch AI Scanner
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
