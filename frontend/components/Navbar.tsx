
import React, { useState } from 'react';
import { ChevronDown, Leaf, Users, Sprout, Info, Home as HomeIcon, Droplet } from 'lucide-react';

interface NavbarProps {
  onNavigate: (page: string, params?: any) => void;
  currentPage: string;
}

export const Navbar: React.FC<NavbarProps> = ({ onNavigate, currentPage }) => {
  const [cropsOpen, setCropsOpen] = useState(false);
  const [growthOpen, setGrowthOpen] = useState(false);

  const navItem = (id: string, label: string, icon: React.ReactNode) => (
    <button
      onClick={() => onNavigate(id)}
      className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-colors ${
        currentPage === id ? 'bg-emerald-100 text-emerald-800 font-semibold' : 'hover:bg-stone-100 text-stone-600'
      }`}
    >
      {icon}
      <span>{label}</span>
    </button>
  );

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-stone-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => onNavigate('home')}>
          <div className="bg-emerald-600 p-2 rounded-xl shadow-lg shadow-emerald-100">
            <Leaf className="text-white w-6 h-6" />
          </div>
          <span className="font-bold text-xl tracking-tight text-emerald-900 hidden sm:block">AgriBuddy</span>
        </div>

        <div className="hidden md:flex items-center gap-2">
          {navItem('home', 'Home', <HomeIcon className="w-4 h-4" />)}
          
          <div className="relative group">
            <button
              onMouseEnter={() => setCropsOpen(true)}
              onMouseLeave={() => setCropsOpen(false)}
              className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-stone-100 text-stone-600"
            >
              <span>🌾 Crops</span>
              <ChevronDown className="w-4 h-4" />
            </button>
            {cropsOpen && (
              <div 
                onMouseEnter={() => setCropsOpen(true)}
                onMouseLeave={() => setCropsOpen(false)}
                className="absolute top-full left-0 bg-white shadow-xl border border-stone-100 rounded-xl w-56 py-2 overflow-hidden animate-in fade-in slide-in-from-top-2"
              >
                <div className="grid grid-cols-2 gap-1 p-1">
                  <button onClick={() => onNavigate('detect', { crop: 'pomegranate' })} className="text-left px-3 py-2 hover:bg-emerald-50 text-stone-700 flex items-center gap-2 text-xs">🍎 Pomegranate</button>
                  <button onClick={() => onNavigate('detect', { crop: 'tomato' })} className="text-left px-3 py-2 hover:bg-emerald-50 text-stone-700 flex items-center gap-2 text-xs">🍅 Tomato</button>
                  <button onClick={() => onNavigate('detect', { crop: 'grapes' })} className="text-left px-3 py-2 hover:bg-emerald-50 text-stone-700 flex items-center gap-2 text-xs">🍇 Grapes</button>
                  <button onClick={() => onNavigate('detect', { crop: 'chilli' })} className="text-left px-3 py-2 hover:bg-emerald-50 text-stone-700 flex items-center gap-2 text-xs">🌶️ Chilli</button>
                  <button onClick={() => onNavigate('detect', { crop: 'cotton' })} className="text-left px-3 py-2 hover:bg-emerald-50 text-stone-700 flex items-center gap-2 text-xs">☁️ Cotton</button>
                  <button onClick={() => onNavigate('detect', { crop: 'rice' })} className="text-left px-3 py-2 hover:bg-emerald-50 text-stone-700 flex items-center gap-2 text-xs">🍚 Rice</button>
                  <button onClick={() => onNavigate('detect', { crop: 'wheat' })} className="text-left px-3 py-2 hover:bg-emerald-50 text-stone-700 flex items-center gap-2 text-xs">🌾 Wheat</button>
                  <button onClick={() => onNavigate('detect', { crop: 'potato' })} className="text-left px-3 py-2 hover:bg-emerald-50 text-stone-700 flex items-center gap-2 text-xs">🥔 Potato</button>
                </div>
              </div>
            )}
          </div>

          {navItem('pesticides', 'Pesticides', <Droplet className="w-4 h-4" />)}
          {navItem('chat', 'Chatroom', <Users className="w-4 h-4" />)}

          <div className="relative group">
            <button
              onMouseEnter={() => setGrowthOpen(true)}
              onMouseLeave={() => setGrowthOpen(false)}
              className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-stone-100 text-stone-600"
            >
              <Sprout className="w-4 h-4" />
              <span>crop growth</span>
              <ChevronDown className="w-4 h-4" />
            </button>
            {growthOpen && (
              <div 
                onMouseEnter={() => setGrowthOpen(true)}
                onMouseLeave={() => setGrowthOpen(false)}
                className="absolute top-full left-0 bg-white shadow-xl border border-stone-100 rounded-xl w-56 py-2 overflow-hidden animate-in fade-in slide-in-from-top-2"
              >
                <div className="grid grid-cols-1 gap-0.5">
                  <button onClick={() => onNavigate('growth', { crop: 'pomegranate' })} className="text-left px-4 py-1.5 hover:bg-emerald-50 text-stone-700 text-xs">Pomegranate Guide</button>
                  <button onClick={() => onNavigate('growth', { crop: 'tomato' })} className="text-left px-4 py-1.5 hover:bg-emerald-50 text-stone-700 text-xs">Tomato Guide</button>
                  <button onClick={() => onNavigate('growth', { crop: 'grapes' })} className="text-left px-4 py-1.5 hover:bg-emerald-50 text-stone-700 text-xs">Grapes Guide</button>
                  <button onClick={() => onNavigate('growth', { crop: 'chilli' })} className="text-left px-4 py-1.5 hover:bg-emerald-50 text-stone-700 text-xs">Chilli Guide</button>
                  <button onClick={() => onNavigate('growth', { crop: 'cotton' })} className="text-left px-4 py-1.5 hover:bg-emerald-50 text-stone-700 text-xs">Cotton Guide</button>
                  <button onClick={() => onNavigate('growth', { crop: 'rice' })} className="text-left px-4 py-1.5 hover:bg-emerald-50 text-stone-700 text-xs">Rice Guide</button>
                  <button onClick={() => onNavigate('growth', { crop: 'wheat' })} className="text-left px-4 py-1.5 hover:bg-emerald-50 text-stone-700 text-xs">Wheat Guide</button>
                  <button onClick={() => onNavigate('growth', { crop: 'potato' })} className="text-left px-4 py-1.5 hover:bg-emerald-50 text-stone-700 text-xs">Potato Guide</button>
                </div>
              </div>
            )}
          </div>

          {navItem('about', 'About', <Info className="w-4 h-4" />)}
        </div>
            <a 
  href="https://crop-2-aotk.onrender.com"   // 👈 replace with your actual link
  target="_blank" 
  rel="noopener noreferrer"
  className="bg-emerald-500 text-white px-4 py-2 rounded-xl font-bold hover:bg-emerald-400 transition"
>
  Upload Image
</a>
        <button className="md:hidden bg-stone-100 p-2 rounded-lg">
          <ChevronDown className="w-6 h-6" />
        </button>
      </div>
    </nav>
  );
};
