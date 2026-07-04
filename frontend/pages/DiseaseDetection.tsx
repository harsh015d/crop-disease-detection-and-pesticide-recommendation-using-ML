
import React, { useState, useRef, useEffect } from 'react';
import { 
  Camera, 
  Upload, 
  RefreshCcw, 
  AlertCircle, 
  CheckCircle2, 
  FlaskConical, 
  ChevronRight, 
  Info, 
  Thermometer, 
  ShieldAlert, 
  Leaf,
  Activity,
  ArrowRight,
  Beaker,
  ClipboardPaste,
  ScanSearch
} from 'lucide-react';
import { CropType } from '../types';
import { detectDisease } from '../services/gemini';

interface DiseaseDetectionProps {
  crop?: CropType;
  onNavigate: (page: string, params?: any) => void;
}

const CROP_OPTIONS: { id: CropType, icon: string, label: string }[] = [
  { id: 'tomato', icon: '🍅', label: 'Tomato' },
  { id: 'pomegranate', icon: '🍎', label: 'Pomegra.' },
  { id: 'grapes', icon: '🍇', label: 'Grapes' },
  { id: 'chilli', icon: '🌶️', label: 'Chilli' },
  { id: 'cotton', icon: '☁️', label: 'Cotton' },
  { id: 'rice', icon: '🍚', label: 'Rice' },
  { id: 'wheat', icon: '🌾', label: 'Wheat' },
  { id: 'potato', icon: '🥔', label: 'Potato' },
];

export const DiseaseDetection: React.FC<DiseaseDetectionProps> = ({ crop: initialCrop, onNavigate }) => {
  const [crop, setCrop] = useState<CropType>(initialCrop || 'tomato');
  const [image, setImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Handle global paste event for images
  useEffect(() => {
    const handlePaste = (e: ClipboardEvent) => {
      const items = e.clipboardData?.items;
      if (items) {
        for (let i = 0; i < items.length; i++) {
          if (items[i].type.indexOf('image') !== -1) {
            const blob = items[i].getAsFile();
            if (blob) {
              const reader = new FileReader();
              reader.onload = (event) => {
                setImage(event.target?.result as string);
                setResult(null);
              };
              reader.readAsDataURL(blob);
            }
          }
        }
      }
    };

    window.addEventListener('paste', handlePaste);
    return () => window.removeEventListener('paste', handlePaste);
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
        setResult(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleScan = async () => {
    if (!image) return;
    setLoading(true);
    try {
      const detectionResult = await detectDisease(crop, image);
      setResult(detectionResult);
    } catch (err) {
      alert("Failed to analyze image. Please check your API key.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <div className="flex flex-col lg:flex-row gap-8 items-start">
        {/* Input Section */}
        <div className="w-full lg:w-1/2 space-y-6">
          <div className="bg-white p-8 rounded-[2.5rem] border border-stone-200 shadow-sm">
            <div className="mb-8">
              <h2 className="text-3xl font-black text-stone-900 tracking-tight mb-2">AI Diagnostic Tool</h2>
              <p className="text-stone-500 font-medium">Upload or paste an image. Our AI will automatically verify the crop and detect diseases.</p>
            </div>
            
            <div className="mb-8">
              <label className="block text-[10px] font-black text-stone-400 uppercase tracking-[0.2em] mb-3">Select Category Hint</label>
              <div className="grid grid-cols-4 gap-2">
                {CROP_OPTIONS.map((opt) => (
                  <button 
                    key={opt.id}
                    onClick={() => { setCrop(opt.id); setResult(null); }}
                    className={`py-3 px-1 rounded-xl border-2 font-bold transition-all flex flex-col items-center justify-center gap-1 ${crop === opt.id ? 'border-emerald-500 bg-emerald-50 text-emerald-800 shadow-sm' : 'border-stone-100 text-stone-400 hover:border-stone-200'}`}
                  >
                    <span className="text-xl">{opt.icon}</span>
                    <span className="text-[9px] uppercase tracking-wider truncate w-full text-center px-1">{opt.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* SMALLER IMAGE BOX */}
            <div className="max-w-sm mx-auto">
              <div 
                onClick={() => fileInputRef.current?.click()}
                className="group cursor-pointer aspect-square bg-stone-50 border-4 border-dashed border-stone-100 rounded-[2rem] flex flex-col items-center justify-center overflow-hidden hover:bg-emerald-50 hover:border-emerald-200 transition-all relative shadow-inner"
              >
                {image ? (
                  <img src={image} className="w-full h-full object-cover" alt="Preview" />
                ) : (
                  <div className="text-center p-6">
                    <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg border border-stone-50 group-hover:scale-110 transition-transform">
                      <Upload className="w-6 h-6 text-emerald-500" />
                    </div>
                    <p className="text-stone-400 font-bold tracking-tight text-sm">Tap to upload or paste</p>
                    <p className="text-stone-300 text-[10px] mt-2 uppercase tracking-widest font-black flex items-center justify-center gap-1">
                      <ClipboardPaste className="w-3 h-3" /> CTRL + V
                    </p>
                  </div>
                )}
              </div>
            </div>
            <input 
              type="file" 
              ref={fileInputRef} 
              className="hidden" 
              accept="image/*" 
              onChange={handleFileChange} 
            />

            <button
              onClick={handleScan}
              disabled={!image || loading}
              className={`w-full mt-8 py-5 rounded-[1.5rem] font-black uppercase tracking-widest text-xs flex items-center justify-center gap-3 transition-all shadow-xl ${
                !image || loading 
                ? 'bg-stone-100 text-stone-300 cursor-not-allowed shadow-none' 
                : 'bg-stone-900 text-white hover:bg-emerald-600 active:scale-[0.98]'
              }`}
            >
              {loading ? <RefreshCcw className="w-5 h-5 animate-spin" /> : <Camera className="w-5 h-5" />}
              {loading ? 'Consulting Digital Pathologist...' : 'Perform AI Scan'}
            </button>
          </div>
        </div>

        {/* Results Section */}
        <div className="w-full lg:w-1/2 min-h-[600px]">
          <div className="bg-white p-8 rounded-[2.5rem] border border-stone-200 shadow-2xl h-full flex flex-col">
            <div className="flex items-center justify-between mb-8 border-b border-stone-100 pb-6">
              <h3 className="font-black text-stone-900 flex items-center gap-3 uppercase tracking-widest text-sm">
                <Activity className="text-emerald-500 w-5 h-5" />
                Diagnostic Report
              </h3>
              {result && (
                <div className="flex items-center gap-2 px-3 py-1 bg-emerald-50 text-emerald-700 rounded-full text-[10px] font-black">
                  <CheckCircle2 className="w-3 h-3" />
                  ANALYSIS COMPLETE
                </div>
              )}
            </div>
            
            {!result && !loading && (
              <div className="flex-1 flex flex-col items-center justify-center text-center opacity-40">
                <div className="w-24 h-24 bg-stone-50 rounded-full flex items-center justify-center mb-6">
                  <Leaf className="w-10 h-10 text-stone-200" />
                </div>
                <h4 className="text-lg font-bold text-stone-400">Awaiting Sample Data</h4>
                <p className="text-sm text-stone-300 max-w-xs mt-2">Upload or paste a photo to generate a detailed agricultural health report.</p>
              </div>
            )}

            {loading && (
              <div className="flex-1 flex flex-col justify-center space-y-8 animate-pulse">
                <div className="h-12 bg-stone-50 rounded-2xl w-3/4"></div>
                <div className="space-y-3">
                  <div className="h-4 bg-stone-50 rounded-xl"></div>
                  <div className="h-4 bg-stone-50 rounded-xl"></div>
                  <div className="h-4 bg-stone-50 rounded-xl w-5/6"></div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="h-24 bg-stone-50 rounded-3xl"></div>
                  <div className="h-24 bg-stone-50 rounded-3xl"></div>
                </div>
              </div>
            )}

            {result && (
              <div className="animate-in fade-in slide-in-from-right-8 duration-500 flex-1 flex flex-col space-y-6">
                {/* Identified Crop Verification */}
                <div className="flex items-center gap-2 px-4 py-2 bg-stone-900 text-white rounded-xl w-fit mb-2">
                  <ScanSearch className="w-4 h-4 text-emerald-400" />
                  <span className="text-[10px] font-black uppercase tracking-widest">Identified Crop: {result.detectedCrop}</span>
                </div>

                {/* Primary Info */}
                <div className="flex justify-between items-start gap-4">
                  <div>
                    <h4 className="text-[10px] font-black text-emerald-600 uppercase tracking-widest mb-1">Detected Pathology</h4>
                    <div className="text-4xl font-black text-stone-900 leading-tight tracking-tighter">{result.diseaseName}</div>
                    <div className="text-sm font-bold text-stone-400 italic mt-1">{result.scientificName}</div>
                  </div>
                  <div className="text-right">
                    <div className={`px-4 py-2 rounded-2xl font-black text-[10px] uppercase tracking-widest mb-2 shadow-sm ${
                      result.severity === 'High' ? 'bg-red-500 text-white' : 
                      result.severity === 'Medium' ? 'bg-amber-500 text-white' : 
                      'bg-emerald-500 text-white'
                    }`}>
                      {result.severity} Severity
                    </div>
                    <div className="text-[10px] font-black text-stone-400 tracking-tighter uppercase">{result.confidence} Confidence</div>
                  </div>
                </div>

                {/* SPECIFIC PESTICIDE NEEDED - HIGHLIGHTED */}
                <div className="p-6 bg-emerald-600 rounded-3xl shadow-xl shadow-emerald-100 flex items-center gap-6 border-4 border-emerald-500/30">
                  <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shrink-0">
                    <Beaker className="w-8 h-8 text-emerald-600" />
                  </div>
                  <div className="flex-1">
                    <h5 className="text-[10px] font-black text-emerald-100 uppercase tracking-widest mb-1">Specific Pesticide Needed</h5>
                    <p className="text-xl font-black text-white leading-none">{result.recommendedPesticide || "Treatment Required"}</p>
                  </div>
                </div>

                {/* Description & Symptoms */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="p-5 bg-stone-50 rounded-[1.5rem] border border-stone-100">
                    <h5 className="text-[10px] font-black text-stone-400 uppercase tracking-widest mb-2 flex items-center gap-2">
                      <Info className="w-3.5 h-3.5" /> Overview
                    </h5>
                    <p className="text-xs text-stone-600 leading-relaxed font-medium">{result.description}</p>
                  </div>
                  <div className="p-5 bg-emerald-50/30 rounded-[1.5rem] border border-emerald-50">
                    <h5 className="text-[10px] font-black text-emerald-600 uppercase tracking-widest mb-2 flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Key Symptoms
                    </h5>
                    <ul className="space-y-1">
                      {result.symptoms?.map((s: string, i: number) => (
                        <li key={i} className="text-[11px] font-bold text-stone-700 flex items-start gap-2">
                          <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full mt-1 shrink-0" />
                          {s}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Management Tabs */}
                <div className="space-y-4">
                  <div className="p-5 bg-amber-50/30 rounded-[1.5rem] border border-amber-50">
                    <h5 className="text-[10px] font-black text-amber-600 uppercase tracking-widest mb-1 flex items-center gap-2">
                      <Thermometer className="w-3.5 h-3.5" /> Environmental Triggers
                    </h5>
                    <p className="text-[11px] text-stone-600 font-bold leading-relaxed">{result.environmentalTriggers}</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="p-4 bg-white border border-stone-100 rounded-2xl shadow-sm">
                      <h5 className="text-[10px] font-black text-stone-400 uppercase tracking-widest mb-1">Cultural Control</h5>
                      <p className="text-[10px] text-stone-600 font-medium leading-relaxed">{result.culturalControl}</p>
                    </div>
                    <div className="p-4 bg-white border border-stone-100 rounded-2xl shadow-sm">
                      <h5 className="text-[10px] font-black text-stone-400 uppercase tracking-widest mb-1">Biological Control</h5>
                      <p className="text-[10px] text-stone-600 font-medium leading-relaxed">{result.biologicalControl}</p>
                    </div>
                  </div>
                </div>

                {/* Call to Action */}
                <div className="mt-auto pt-6 border-t border-stone-50">
                  <div className="flex flex-col sm:flex-row gap-3">
                    <button 
                      onClick={() => onNavigate('pesticides', { query: result.recommendedPesticide || result.diseaseName, crop: result.detectedCrop.toLowerCase() })}
                      className="flex-1 bg-stone-900 text-white py-4 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-stone-800 transition-all shadow-xl shadow-stone-100 flex items-center justify-center gap-3"
                    >
                      <FlaskConical className="w-4 h-4" />
                      Browse Chemical Store
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
