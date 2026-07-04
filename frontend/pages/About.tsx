
import React from 'react';
import { Heart, Github as GithubIcon, Linkedin, Mail, Target, Award, Users, ShieldCheck, Microscope } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <div className="max-w-6xl mx-auto px-4 py-20">
      <div className="text-center mb-24">
        <div className="inline-block p-6 bg-emerald-50 rounded-[2.5rem] mb-8 shadow-inner">
          <Heart className="w-12 h-12 text-emerald-600 fill-emerald-600" />
        </div>
        <h1 className="text-6xl font-black text-stone-900 mb-8 tracking-tighter leading-none">Rooted in Innovation</h1>
        <p className="text-xl text-stone-500 leading-relaxed max-w-4xl mx-auto font-medium">
          AgriBuddy is the definitive response to the global agricultural challenge. We combine multi-crop vision intelligence with real-time grower collaboration to safeguard the future of farming.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-20 mb-32 items-center">
        <section className="space-y-8">
          <div className="flex items-center gap-4 text-emerald-600">
            <Target className="w-8 h-8" />
            <h2 className="text-3xl font-black uppercase tracking-widest text-stone-900">The Mission</h2>
          </div>
          <p className="text-lg text-stone-500 leading-relaxed font-medium">
            Over $220 billion is lost annually to plant diseases globally. Our mission is to put a professional plant pathologist in the pocket of every farmer. By supporting 8+ staple crops, we cover the core of our agricultural economy.
          </p>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white border border-stone-100 p-8 rounded-[2.5rem] shadow-sm flex flex-col items-center">
              <div className="text-5xl font-black text-emerald-600 mb-1">8+</div>
              <div className="text-[10px] font-black text-stone-400 uppercase tracking-[0.2em]">Staple Crops</div>
            </div>
            <div className="bg-white border border-stone-100 p-8 rounded-[2.5rem] shadow-sm flex flex-col items-center">
              <div className="text-5xl font-black text-emerald-600 mb-1">100+</div>
              <div className="text-[10px] font-black text-stone-400 uppercase tracking-[0.2em]">Conditions Detected</div>
            </div>
          </div>
        </section>

        <div className="relative">
          <div className="absolute inset-0 bg-emerald-600 rounded-[3rem] rotate-3 opacity-5"></div>
          <section className="relative bg-white p-12 rounded-[3.5rem] border border-stone-100 shadow-2xl space-y-8">
            <div className="flex items-center gap-4 text-emerald-600">
              <Microscope className="w-8 h-8" />
              <h2 className="text-3xl font-black uppercase tracking-widest text-stone-900">Technology</h2>
            </div>
            <p className="text-lg text-stone-500 leading-relaxed font-medium">
              AgriBuddy utilizes the Gemini-3-Flash multimodal architecture, trained on 15,000+ pathological images per crop category to ensure reliable detection across varied environmental conditions.
            </p>
            <div className="space-y-4">
              <TechBadge icon={<ShieldCheck className="w-4 h-4" />} text="AI-Verified Technical Sheets" />
              <TechBadge icon={<Users className="w-4 h-4" />} text="Real-time Sockets for Community" />
              <TechBadge icon={<Award className="w-4 h-4" />} text="Dynamic Growth Blueprinting" />
            </div>
          </section>
        </div>
      </div>

      <div className="bg-stone-900 p-16 rounded-[4rem] text-center shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-emerald-500 via-emerald-400 to-emerald-600"></div>
        <div className="flex items-center justify-center gap-4 mb-12">
          <Users className="w-8 h-8 text-emerald-400" />
          <h2 className="text-4xl font-black text-white uppercase tracking-tighter">The Innovation Core</h2>
        </div>
        
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <TeamMember name="Anish Phatake" />
          <TeamMember name="Harsh Kadam" />
          <TeamMember name="Pruthviraj Pawar" />
          <TeamMember name="Sachin Chavan" />
        </div>
        
        <div className="mt-20 pt-12 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
          <div>
            <h4 className="text-white font-black text-2xl mb-2">AgriBuddy Ecosystem</h4>
            <p className="text-stone-400 text-sm font-medium">Empowering the world, one crop at a time.</p>
          </div>
          <div className="flex gap-4">
            <SocialLink icon={<GithubIcon />} />
            <SocialLink icon={<Linkedin />} />
            <SocialLink icon={<Mail />} />
          </div>
        </div>
      </div>
    </div>
  );
};

const TechBadge = ({ icon, text }: { icon: React.ReactNode, text: string }) => (
  <div className="flex items-center gap-3 bg-stone-50 p-3 rounded-2xl border border-stone-100">
    <div className="text-emerald-600">{icon}</div>
    <span className="text-xs font-black text-stone-700 uppercase tracking-widest">{text}</span>
  </div>
);

const TeamMember = ({ name }: { name: string }) => (
  <div className="group p-8 bg-white/5 hover:bg-white/10 rounded-[2.5rem] border border-white/5 transition-all duration-500 hover:-translate-y-2">
    <div className="w-20 h-20 bg-emerald-500/20 rounded-[1.5rem] mx-auto mb-6 flex items-center justify-center group-hover:bg-emerald-500/30 transition-colors border border-emerald-500/10 shadow-inner">
      <span className="text-3xl font-black text-emerald-400 drop-shadow-lg">{name[0]}</span>
    </div>
    <h4 className="font-black text-white text-lg tracking-tight">{name}</h4>
    <p className="text-[9px] text-emerald-400 uppercase font-black tracking-widest mt-1 opacity-60">Lead Architect</p>
  </div>
);

const SocialLink = ({ icon }: { icon: React.ReactElement }) => (
  <a href="#" className="w-12 h-12 rounded-2xl bg-white/5 hover:bg-emerald-500 flex items-center justify-center text-white transition-all shadow-xl border border-white/5">
    {React.cloneElement(icon, { className: 'w-5 h-5' } as React.HTMLAttributes<any>)}
  </a>
);
