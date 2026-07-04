
import React from 'react';
import { Camera, Search, MessageSquare, BookOpen, ShieldCheck, Leaf, Users, FlaskConical } from 'lucide-react';

export const Home: React.FC<{ onNavigate: (p: string) => void }> = ({ onNavigate }) => {
  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <div className="text-center mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-50 text-emerald-600 rounded-full text-xs font-black uppercase tracking-widest mb-4">
          <Leaf className="w-3 h-3" />
          The Future of Farming
        </div>
        <h1 className="text-5xl md:text-6xl font-extrabold text-stone-900 mb-6 leading-tight tracking-tighter">
          Empowering Growers with <span className="text-emerald-600">Precision AI</span>
        </h1>
        <p className="text-lg text-stone-600 max-w-3xl mx-auto leading-relaxed font-medium">
          The ultimate digital companion for the modern agriculturist. Detect diseases across 8+ major crops in seconds, access verified pesticide protocols, and engage with a nationwide community of experts.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6 mb-20">
        <div className="bg-emerald-600 text-white p-8 rounded-[2.5rem] shadow-xl flex flex-col justify-between group hover:-translate-y-2 transition-all">
          <div>
            <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center mb-6 backdrop-blur-md">
              <Camera className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-black mb-3 tracking-tight">AI Diagnostics</h2>
            <p className="opacity-90 mb-8 text-sm leading-relaxed font-medium">Detect 100+ conditions across Tomato, Rice, Wheat, Cotton, and more with 95% professional accuracy.</p>
          </div>
          <button 
            onClick={() => onNavigate('detect')}
            className="bg-white text-emerald-700 font-black py-4 px-6 rounded-2xl hover:bg-emerald-50 transition-all w-full text-xs uppercase tracking-widest"
          >
            Launch Scanner
          </button>
        </div>

        <div className="bg-stone-900 text-white p-8 rounded-[2.5rem] shadow-xl flex flex-col justify-between group hover:-translate-y-2 transition-all">
          <div>
            <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center mb-6 backdrop-blur-md">
              <Users className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-black mb-3 tracking-tight">Community Hub</h2>
            <p className="opacity-80 mb-8 text-sm leading-relaxed font-medium">Join crop-specific chatrooms to discuss yields and market prices with over 10,000 verified growers.</p>
          </div>
          <button 
            onClick={() => onNavigate('chat')}
            className="bg-emerald-500 text-white font-black py-4 px-6 rounded-2xl hover:bg-emerald-400 transition-all w-full text-xs uppercase tracking-widest"
          >
            Join Rooms
          </button>
        </div>

        <div className="bg-white border border-stone-200 text-stone-900 p-8 rounded-[2.5rem] shadow-xl flex flex-col justify-between group hover:-translate-y-2 transition-all">
          <div>
            <div className="w-12 h-12 bg-emerald-50 rounded-2xl flex items-center justify-center mb-6">
              <FlaskConical className="w-6 h-6 text-emerald-600" />
            </div>
            <h2 className="text-2xl font-black mb-3 tracking-tight">Tech Archive</h2>
            <p className="text-stone-500 mb-8 text-sm leading-relaxed font-medium">Access technical data on professional pesticides, dosages, and cultural management strategies.</p>
          </div>
          <button 
            onClick={() => onNavigate('pesticides')}
            className="bg-stone-900 text-white font-black py-4 px-6 rounded-2xl hover:bg-stone-800 transition-all w-full text-xs uppercase tracking-widest"
          >
            Explore Data
          </button>
        </div>
      </div>

      <div className="space-y-12">
        <div className="text-center">
          <h2 className="text-3xl font-black text-stone-900 tracking-tight">How to use AgriBuddy?</h2>
          <div className="w-20 h-1.5 bg-emerald-500 mx-auto mt-4 rounded-full"></div>
        </div>
        <div className="grid sm:grid-cols-3 gap-8">
          <Step 
            number="01" 
            title="Upload Sample" 
            desc="Take a high-res photo of any affected plant part. Our AI handles the crop recognition automatically." 
            icon={<Camera className="w-6 h-6 text-emerald-600"/>}
          />
          <Step 
            number="02" 
            title="Get Diagnosis" 
            desc="Review the pathological report containing severity, symptoms, and biological triggers." 
            icon={<Search className="w-6 h-6 text-emerald-600"/>}
          />
          <Step 
            number="03" 
            title="Apply Remediation" 
            desc="Follow linked pesticide guides and cultural practices to salvage your yield and protect the soil." 
            icon={<ShieldCheck className="w-6 h-6 text-emerald-600"/>}
          />
        </div>
      </div>
    </div>
  );
};

const Step = ({ number, title, desc, icon }: { number: string, title: string, desc: string, icon: React.ReactNode }) => (
  <div className="relative p-8 bg-white border border-stone-100 rounded-[2rem] shadow-sm hover:shadow-md transition-shadow">
    <div className="absolute -top-3 -left-3 w-10 h-10 bg-emerald-100 text-emerald-800 flex items-center justify-center rounded-full font-black text-xs">
      {number}
    </div>
    <div className="mb-6 w-12 h-12 bg-stone-50 rounded-2xl flex items-center justify-center">{icon}</div>
    <h3 className="font-black text-lg mb-3 text-stone-900 uppercase tracking-tight">{title}</h3>
    <p className="text-stone-500 text-sm leading-relaxed font-medium">{desc}</p>
  </div>
);
