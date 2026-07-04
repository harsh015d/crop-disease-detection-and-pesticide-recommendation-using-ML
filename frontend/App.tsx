
import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Home } from './pages/Home';
import { DiseaseDetection } from './pages/DiseaseDetection';
import { Pesticides } from './pages/Pesticides';
import { Chatroom } from './pages/Chatroom';
import { CropGrowth } from './pages/CropGrowth';
import { About } from './pages/About';
import { CropType } from './types';

function App() {
  const [page, setPage] = useState('home');
  const [params, setParams] = useState<any>(null);

  const navigate = (nextPage: string, nextParams?: any) => {
    setPage(nextPage);
    setParams(nextParams);
    window.scrollTo(0, 0);
  };

  const renderPage = () => {
    switch (page) {
      case 'home':
        return <Home onNavigate={navigate} />;
      case 'detect':
        return <DiseaseDetection crop={params?.crop} onNavigate={navigate} />;
      case 'pesticides':
        return <Pesticides initialQuery={params?.query} initialCrop={params?.crop} />;
      case 'chat':
        return <Chatroom />;
      case 'growth':
        return <CropGrowth crop={params?.crop} onNavigate={navigate} />;
      case 'about':
        return <About />;
      default:
        return <Home onNavigate={navigate} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar onNavigate={navigate} currentPage={page} />
      
      <main className="flex-1 bg-stone-50 pb-20">
        {renderPage()}
      </main>

      <footer className="bg-stone-900 text-white py-12 px-4">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12">
          <div className="col-span-2">
            <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <span className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center text-sm">AB</span>
              AgriBuddy AI
            </h3>
            <p className="text-stone-400 max-sm mb-6 leading-relaxed">
              Leading the digital revolution in farming with precision disease diagnostics and community-driven knowledge sharing.
            </p>
            <div className="text-stone-500 text-xs uppercase font-black tracking-tighter">
              © 2025 AGRIBUDDY INC. SUSTAINABLE FARMING FOR ALL.
            </div>
          </div>
          <div>
            <h4 className="font-bold mb-6 text-stone-200">Quick Links</h4>
            <ul className="space-y-4 text-stone-400 text-sm">
              <li><button onClick={() => navigate('home')} className="hover:text-emerald-400">Home</button></li>
              <li><button onClick={() => navigate('detect')} className="hover:text-emerald-400">Crop Scan</button></li>
              <li><button onClick={() => navigate('pesticides')} className="hover:text-emerald-400">Pesticides</button></li>
              <li><button onClick={() => navigate('chat')} className="hover:text-emerald-400">Chatroom</button></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6 text-stone-200">Resources</h4>
            <ul className="space-y-4 text-stone-400 text-sm">
              <li><button onClick={() => navigate('growth')} className="hover:text-emerald-400">Growth Guide</button></li>
              <li><button onClick={() => navigate('about')} className="hover:text-emerald-400">About Us</button></li>
              <li><a href="#" className="hover:text-emerald-400">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-emerald-400">Terms of Service</a></li>
            </ul>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
