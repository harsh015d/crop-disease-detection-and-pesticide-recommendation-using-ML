
import React, { useState, useEffect, useMemo } from 'react';
import { PESTICIDES } from '../constants';
import { 
  Droplet, 
  Info, 
  AlertTriangle, 
  ShieldCheck, 
  Search, 
  X, 
  Clock, 
  HelpCircle, 
  Layers, 
  Sprout, 
  FlaskConical, 
  Thermometer, 
  Target,
  Beaker,
  ChevronRight,
  Filter,
  Building2,
  Tag,
  ChevronDown
} from 'lucide-react';
import { Pesticide, CropType, PesticideCategory } from '../types';

interface PesticidesProps {
  initialQuery?: string;
  initialCrop?: CropType;
}

const CATEGORIES: (PesticideCategory | 'All')[] = ['All', 'Organic', 'Chemical', 'Bio-pesticide', 'Fungicide', 'Insecticide', 'Bactericide'];

export const Pesticides: React.FC<PesticidesProps> = ({ initialQuery = '', initialCrop }) => {
  const [selectedPest, setSelectedPest] = useState<Pesticide | null>(null);
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [cropFilter, setCropFilter] = useState<string>('All');
  const [categoryFilter, setCategoryFilter] = useState<PesticideCategory | 'All'>('All');
  const [companyFilter, setCompanyFilter] = useState<string>('All');

  // Dynamically extract unique compatible crops from the pesticide dataset
  const allCrops = useMemo(() => {
    const cropsSet = new Set<string>();
    PESTICIDES.forEach(p => {
      p.compatibleCrops.forEach(c => cropsSet.add(c));
    });
    return ['All', ...Array.from(cropsSet).sort()];
  }, []);

  // Extract unique companies from the dataset
  const companies = useMemo(() => {
    const set = new Set(PESTICIDES.map(p => p.company));
    return ['All', ...Array.from(set).sort()];
  }, []);

  useEffect(() => {
    if (initialQuery) setSearchQuery(initialQuery);
    if (initialCrop) {
      // Find the proper capitalized name if it exists in our dynamic list
      const capitalized = initialCrop.charAt(0).toUpperCase() + initialCrop.slice(1);
      setCropFilter(allCrops.includes(capitalized) ? capitalized : 'All');
    }
  }, [initialQuery, initialCrop, allCrops]);

  const filteredPesticides = useMemo(() => {
    return PESTICIDES.filter((p) => {
      const query = searchQuery.toLowerCase();
      const matchesSearch = (
        p.name.toLowerCase().includes(query) ||
        p.target.toLowerCase().includes(query) ||
        p.compatibleCrops.some(c => c.toLowerCase().includes(query)) ||
        p.description.toLowerCase().includes(query)
      );
      
      const matchesCrop = cropFilter === 'All' || 
        p.compatibleCrops.some(c => c.toLowerCase() === cropFilter.toLowerCase());

      const matchesCategory = categoryFilter === 'All' || p.category === categoryFilter;
      const matchesCompany = companyFilter === 'All' || p.company === companyFilter;

      return matchesSearch && matchesCrop && matchesCategory && matchesCompany;
    });
  }, [searchQuery, cropFilter, categoryFilter, companyFilter]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 bg-emerald-100 rounded-lg flex items-center justify-center text-emerald-600">
                <FlaskConical className="w-5 h-5" />
              </div>
              <span className="text-xs font-black text-emerald-600 uppercase tracking-widest">AgriBuddy Archive</span>
            </div>
            <h1 className="text-4xl font-extrabold text-stone-900 mb-4 tracking-tight">Pesticide Encyclopedia</h1>
            <p className="text-stone-500 max-w-xl leading-relaxed font-medium">
              Access professional-grade data on 85+ specialized agricultural solutions. Filter by crop compatibility, type, or manufacturer to find your precise remedy.
            </p>
          </div>
          
          <div className="w-full md:w-[450px]">
            <div className="relative">
              <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-stone-400" />
              </div>
              <input
                type="text"
                placeholder="Search target disease, pest or chemical..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-10 py-4 bg-white border border-stone-200 rounded-[1.25rem] focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all shadow-sm font-medium text-sm"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute inset-y-0 right-4 flex items-center text-stone-400 hover:text-stone-600"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Advanced Filters */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6 bg-white border border-stone-100 rounded-[2rem] shadow-sm">
          {/* Crop Compatibility Filter */}
          <div className="space-y-3">
            <label className="text-[10px] font-black text-stone-400 uppercase tracking-widest flex items-center gap-2">
              <Sprout className="w-3.5 h-3.5" /> Crop Compatibility
            </label>
            <div className="relative">
              <select 
                value={cropFilter}
                onChange={(e) => setCropFilter(e.target.value)}
                className="w-full appearance-none bg-stone-50 border border-stone-100 rounded-xl px-4 py-2.5 text-xs font-bold text-stone-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 cursor-pointer"
              >
                {allCrops.map(c => (
                  <option key={c} value={c}>{c === 'All' ? 'All Crops' : c}</option>
                ))}
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400 pointer-events-none" />
            </div>
          </div>

          {/* Category Filter */}
          <div className="space-y-3">
            <label className="text-[10px] font-black text-stone-400 uppercase tracking-widest flex items-center gap-2">
              <Tag className="w-3.5 h-3.5" /> Treatment Type
            </label>
            <div className="relative">
              <select 
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value as any)}
                className="w-full appearance-none bg-stone-50 border border-stone-100 rounded-xl px-4 py-2.5 text-xs font-bold text-stone-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 cursor-pointer"
              >
                {CATEGORIES.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400 pointer-events-none" />
            </div>
          </div>

          {/* Company Filter */}
          <div className="space-y-3">
            <label className="text-[10px] font-black text-stone-400 uppercase tracking-widest flex items-center gap-2">
              <Building2 className="w-3.5 h-3.5" /> Manufacturer
            </label>
            <div className="relative">
              <select 
                value={companyFilter}
                onChange={(e) => setCompanyFilter(e.target.value)}
                className="w-full appearance-none bg-stone-50 border border-stone-100 rounded-xl px-4 py-2.5 text-xs font-bold text-stone-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 cursor-pointer"
              >
                {companies.map(comp => (
                  <option key={comp} value={comp}>{comp}</option>
                ))}
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400 pointer-events-none" />
            </div>
          </div>
        </div>
      </div>

      {filteredPesticides.length > 0 ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPesticides.map((p) => (
            <div 
              key={p.id}
              onClick={() => setSelectedPest(p)}
              className="bg-white p-6 rounded-[2rem] border border-stone-100 hover:border-emerald-200 hover:shadow-2xl hover:-translate-y-1 transition-all cursor-pointer group flex flex-col h-full relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity">
                <Beaker className="w-20 h-20" />
              </div>
              
              <div className="flex justify-between items-start mb-6">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all shadow-sm ${
                  p.category === 'Organic' ? 'bg-emerald-50 text-emerald-600' :
                  p.category === 'Bio-pesticide' ? 'bg-amber-50 text-amber-600' :
                  'bg-blue-50 text-blue-600'
                } group-hover:scale-110`}>
                  <Droplet className="w-7 h-7" />
                </div>
                <div className="flex flex-col items-end gap-1.5">
                   <span className="px-2.5 py-1 bg-stone-900 text-white rounded-lg text-[9px] font-black uppercase tracking-wider">{p.category}</span>
                   <span className="text-[10px] font-bold text-stone-400 flex items-center gap-1">
                     <Building2 className="w-3 h-3" /> {p.company}
                   </span>
                </div>
              </div>

              <h3 className="text-xl font-black text-stone-900 mb-2 leading-tight group-hover:text-emerald-700 transition-colors">{p.name}</h3>
              <p className="text-stone-400 text-xs mb-6 flex-1 line-clamp-2 leading-relaxed font-medium">{p.description}</p>
              
              <div className="pt-4 border-t border-stone-50 mt-auto flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Target className="w-3.5 h-3.5 text-stone-300" />
                  <span className="text-[10px] font-bold text-stone-500 truncate max-w-[120px]">{p.target}</span>
                </div>
                <div className="flex items-center gap-1 text-[10px] font-black text-emerald-600 uppercase tracking-widest">
                  View Specs
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-24 bg-white rounded-[3rem] border-2 border-stone-50 border-dashed">
          <div className="w-20 h-20 bg-stone-50 rounded-full flex items-center justify-center mx-auto mb-6 text-stone-300">
            <Search className="w-10 h-10" />
          </div>
          <h3 className="text-xl font-black text-stone-900 mb-2">No matching solutions found</h3>
          <p className="text-stone-500 font-medium">Try broadening your search criteria or changing filters.</p>
          <button 
            onClick={() => { setSearchQuery(''); setCropFilter('All'); setCategoryFilter('All'); setCompanyFilter('All'); }}
            className="mt-8 text-emerald-600 font-black text-[10px] uppercase tracking-widest hover:text-emerald-700 flex items-center gap-2 mx-auto"
          >
            Reset all filters
          </button>
        </div>
      )}

      {selectedPest && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-stone-900/60 backdrop-blur-md animate-in fade-in duration-300">
          <div className="bg-white w-full max-w-2xl rounded-[3rem] overflow-hidden shadow-2xl animate-in zoom-in-95 duration-300 h-fit max-h-[95vh] flex flex-col border border-white/20">
            {/* Header */}
            <div className="bg-stone-900 p-8 md:p-10 text-white relative flex-shrink-0">
              <button 
                onClick={() => setSelectedPest(null)}
                className="absolute top-6 right-6 hover:bg-white/10 p-2.5 rounded-full transition-colors group"
              >
                <X className="w-6 h-6 text-stone-400 group-hover:text-white" />
              </button>
              <div className="flex items-center gap-4 mb-4">
                <div className="px-3 py-1 bg-emerald-500 rounded-lg text-[9px] font-black uppercase tracking-[0.15em] text-stone-900">
                  {selectedPest.category}
                </div>
                <div className="flex items-center gap-1.5 text-[9px] font-black uppercase tracking-[0.15em] text-stone-400">
                  <Building2 className="w-3.5 h-3.5" />
                  {selectedPest.company}
                </div>
              </div>
              <h2 className="text-3xl md:text-4xl font-black mb-4 tracking-tighter leading-tight">{selectedPest.name}</h2>
              <div className="flex flex-wrap gap-2">
                {selectedPest.compatibleCrops.map(c => (
                   <span key={c} className="px-3 py-1 bg-white/5 rounded-lg text-[10px] font-black uppercase tracking-wider border border-white/10 text-stone-300">{c}</span>
                ))}
              </div>
            </div>
            
            {/* Content Body */}
            <div className="p-8 md:p-10 space-y-8 overflow-y-auto bg-stone-50/50 custom-scrollbar flex-1">
              
              {/* Top Stats: What & How Much */}
              <div className="grid sm:grid-cols-2 gap-4">
                <StatCard 
                  icon={<Target className="w-4 h-4" />} 
                  title="Target Pathogens" 
                  value={selectedPest.target} 
                />
                <StatCard 
                  icon={<Beaker className="w-4 h-4" />} 
                  title="Recommended Dosage" 
                  value={selectedPest.dosage} 
                  highlight
                />
              </div>

              {/* Detailed Application Guide: Why, When, How */}
              <div className="space-y-8">
                <SectionHeader title="Technical Protocol" />
                
                <ApplicationSection 
                  icon={<HelpCircle className="w-6 h-6 text-emerald-500" />}
                  label="Purpose of Application"
                  description={selectedPest.purpose}
                />

                <ApplicationSection 
                  icon={<Clock className="w-6 h-6 text-amber-500" />}
                  label="Optimal Spray Timing"
                  description={selectedPest.timing}
                />

                <ApplicationSection 
                  icon={<Sprout className="w-6 h-6 text-emerald-700" />}
                  label="Correct Application Method"
                  description={selectedPest.method}
                />
              </div>

              {/* Description Block */}
              <div className="p-6 bg-white border border-stone-100 rounded-[2rem] shadow-sm">
                 <h4 className="text-[10px] font-black text-stone-400 uppercase tracking-widest mb-3">Product Summary</h4>
                 <p className="text-stone-600 text-sm leading-relaxed font-medium">{selectedPest.description}</p>
              </div>

              {/* Safety Block */}
              <div className="bg-red-50 border border-red-100 p-6 rounded-[2rem] flex gap-5">
                <div className="bg-red-100 p-3 rounded-2xl h-fit shadow-inner">
                  <AlertTriangle className="text-red-600 w-6 h-6 shrink-0" />
                </div>
                <div>
                  <h4 className="text-[10px] font-black text-red-900 uppercase mb-2 tracking-[0.2em]">Safety & Pre-Harvest Protocol</h4>
                  <p className="text-red-800 text-sm leading-relaxed font-bold italic">"{selectedPest.safety}"</p>
                </div>
              </div>

              <button 
                onClick={() => setSelectedPest(null)}
                className="w-full bg-stone-900 text-white py-5 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-stone-800 transition-all shadow-xl shadow-stone-200"
              >
                Close Technical Sheet
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const SectionHeader = ({ title }: { title: string }) => (
  <div className="flex items-center gap-4">
    <div className="h-px bg-stone-200 flex-1"></div>
    <span className="text-[10px] font-black text-stone-400 uppercase tracking-[0.3em]">{title}</span>
    <div className="h-px bg-stone-200 flex-1"></div>
  </div>
);

const StatCard = ({ icon, title, value, highlight }: { icon: React.ReactNode, title: string, value: string, highlight?: boolean }) => (
  <div className={`p-6 rounded-[2rem] border transition-all ${highlight ? 'bg-emerald-600 border-emerald-700 text-white shadow-lg' : 'bg-white border-stone-100 text-stone-800 shadow-sm'}`}>
    <div className="flex items-center gap-3 mb-3">
      <div className={`p-2 rounded-xl ${highlight ? 'bg-white/20 text-white' : 'bg-stone-50 text-emerald-600'}`}>{icon}</div>
      <h4 className={`text-[10px] font-black uppercase tracking-widest ${highlight ? 'text-white/70' : 'text-stone-400'}`}>{title}</h4>
    </div>
    <p className={`font-black text-base leading-tight ${highlight ? 'text-white' : 'text-stone-900'}`}>{value}</p>
  </div>
);

const ApplicationSection = ({ icon, label, description }: { icon: React.ReactNode, label: string, description: string }) => (
  <div className="flex gap-6 group">
    <div className="w-14 h-14 bg-white rounded-2xl border border-stone-100 flex items-center justify-center flex-shrink-0 shadow-sm group-hover:shadow-md transition-shadow group-hover:-translate-y-1 transition-transform">
      {icon}
    </div>
    <div className="flex-1 pt-1">
      <h4 className="text-[10px] font-black text-stone-900 uppercase tracking-widest mb-1.5 flex items-center gap-2">
        {label}
      </h4>
      <p className="text-stone-600 text-sm leading-relaxed font-semibold">{description}</p>
    </div>
  </div>
);
