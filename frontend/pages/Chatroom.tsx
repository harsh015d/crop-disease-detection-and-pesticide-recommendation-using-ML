
import React, { useState, useEffect, useRef } from 'react';
import { 
  Send, 
  Users, 
  ArrowLeft, 
  MoreVertical, 
  Smile, 
  Plus, 
  Camera, 
  LogOut, 
  Info, 
  UserCircle, 
  Trash2, 
  X, 
  CheckCircle2, 
  MinusCircle, 
  Clock, 
  Sprout,
  ChevronDown,
  LayoutGrid,
  Fingerprint,
  Lock,
  AlertCircle,
  ShieldCheck,
  RefreshCcw
} from 'lucide-react';
import { CropType, Message, UserStatus } from '../types';

// IMPORTANT: Change this to your deployed Python API URL
const API_URL = 'https://crop-entire-project-backend.onrender.com';

interface UserIdentity {
  name: string;
  idNumber: string;
  joinedCrop: CropType;
  status: UserStatus;
  avatar: string | null;
}

const ROOM_OPTIONS: { id: CropType, icon: string, label: string }[] = [
  { id: 'tomato', icon: '🍅', label: 'Tomato' },
  { id: 'pomegranate', icon: '🍎', label: 'Pomegranate' },
  { id: 'grapes', icon: '🍇', label: 'Grapes' },
  { id: 'chilli', icon: '🌶️', label: 'Chilli' },
  { id: 'cotton', icon: '☁️', label: 'Cotton' },
  { id: 'rice', icon: '🍚', label: 'Rice' },
  { id: 'wheat', icon: '🌾', label: 'Wheat' },
  { id: 'potato', icon: '🥔', label: 'Potato' },
];

const COMMON_EMOJIS = [
  '🌱', '🌾', '🚜', '🍅', '🍎', '💧', '☀️', '🐛', '🍃', '👨‍🌾', 
  '👍', '🙏', '😊', '🙌', '🌿', '📍', '✅', '❌', '❓',
  '🔥', '❤️', '😂', '😮', '😢', '💯', '✨', '🌍', '🌞', '🌧️'
];

const STATUS_CONFIG: Record<UserStatus, { icon: React.ReactNode, color: string, bg: string, text: string }> = {
  'Active': { icon: <CheckCircle2 className="w-4 h-4" />, color: 'bg-emerald-500', bg: 'bg-emerald-50', text: 'text-emerald-700' },
  'Busy': { icon: <MinusCircle className="w-4 h-4" />, color: 'bg-red-500', bg: 'bg-red-50', text: 'text-red-700' },
  'Farming': { icon: <Sprout className="w-4 h-4" />, color: 'bg-amber-500', bg: 'bg-amber-50', text: 'text-amber-700' },
  'Away': { icon: <Clock className="w-4 h-4" />, color: 'bg-stone-400', bg: 'bg-stone-100', text: 'text-stone-600' }
};

const STATUS_OPTIONS: UserStatus[] = ['Active', 'Busy', 'Farming', 'Away'];

export const Chatroom: React.FC = () => {
  const [user, setUser] = useState<UserIdentity | null>(null);
  const [nameInput, setNameInput] = useState('');
  const [idInput, setIdInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [statusInput, setStatusInput] = useState<UserStatus>('Active');
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
  const [selectedCrop, setSelectedCrop] = useState<CropType>('tomato');
  
  const [messages, setMessages] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [inputText, setInputText] = useState('');
  const [showEmojis, setShowEmojis] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const [showStatusPicker, setShowStatusPicker] = useState(false);
  const [previewImage, setPreviewImage] = useState<string | null>(null);

  const scrollRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const avatarInputRef = useRef<HTMLInputElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  // Auto-fetch messages every 3 seconds
  useEffect(() => {
    let interval: any;
    if (user) {
      fetchMessages();
      interval = setInterval(fetchMessages, 3000);
    }
    return () => clearInterval(interval);
  }, [user, user?.joinedCrop]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages]);

  const fetchMessages = async () => {
    if (!user) return;
    try {
      const response = await fetch(`${API_URL}/messages/${user.joinedCrop}?user_id=${user.idNumber}`);
      if (response.ok) {
        const data = await response.json();
        setMessages(data);
      }
    } catch (err) {
      console.error("Fetch failed", err);
    }
  };

  const handleJoin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    
    try {
      const response = await fetch(`${API_URL}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          unique_id: idInput,
          name: nameInput.trim(),
          password: passwordInput,
          avatar: avatarPreview
        })
      });

      if (response.ok) {
        const data = await response.json();
        setUser({ 
          name: data.name, 
          idNumber: data.unique_id, 
          joinedCrop: selectedCrop, 
          status: statusInput, 
          avatar: data.avatar 
        });
      } else {
        const errData = await response.json();
        setError(errData.detail || "Authentication failed");
      }
    } catch (err) {
      setError("Cannot connect to Python server. Please make sure main.py is running on port 8000.");
    } finally {
      setLoading(false);
    }
  };

  const handleSend = async () => {
    if ((!inputText.trim() && !previewImage) || !user) return;

    try {
      await fetch(`${API_URL}/messages`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          user_id_string: user.idNumber,
          crop_type: user.joinedCrop,
          text: inputText.trim() || null,
          image: previewImage || null
        })
      });
      setInputText('');
      setPreviewImage(null);
      fetchMessages();
    } catch (err) {
      alert("Failed to send message");
    }
  };

  const clearCurrentChat = async () => {
    if (!user) return;
    if (!confirm("This will hide all current messages from your view only. Others will still see them. Proceed?")) return;
    
    try {
      await fetch(`${API_URL}/messages/clear?user_id_string=${user.idNumber}&crop_type=${user.joinedCrop}`, {
        method: 'POST'
      });
      fetchMessages();
      setShowMenu(false);
    } catch (err) {
      alert("Clear failed");
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setPreviewImage(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  if (!user) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center p-4">
        <div className="bg-white w-full max-w-lg rounded-[2.5rem] shadow-2xl border border-stone-100 overflow-hidden">
          <div className="bg-emerald-600 p-8 text-center text-white">
            <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4 backdrop-blur-md relative border-2 border-white/30">
              {avatarPreview ? (
                <img src={avatarPreview} className="w-full h-full rounded-full object-cover" alt="Avatar" />
              ) : (
                <UserCircle className="w-10 h-10 text-white/80" />
              )}
              <button onClick={() => avatarInputRef.current?.click()} className="absolute bottom-0 right-0 bg-white text-emerald-600 p-1.5 rounded-full shadow-lg"><Camera className="w-3.5 h-3.5" /></button>
              <input type="file" ref={avatarInputRef} className="hidden" accept="image/*" onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) {
                  const r = new FileReader();
                  r.onloadend = () => setAvatarPreview(r.result as string);
                  r.readAsDataURL(f);
                }
              }} />
            </div>
            <h2 className="text-2xl font-black">Community SQL Hub</h2>
            <p className="text-emerald-50 text-[10px] font-black uppercase tracking-widest">Global Agricultural Connection</p>
          </div>
          
          <form onSubmit={handleJoin} className="p-8 space-y-5">
            {error && (
              <div className="p-4 bg-red-50 border border-red-100 rounded-2xl flex items-center gap-3 text-red-600 text-xs font-bold">
                <AlertCircle className="w-4 h-4 shrink-0" />
                {error}
              </div>
            )}
            
            <div className="space-y-4">
              <input type="text" required value={nameInput} onChange={(e) => setNameInput(e.target.value)} placeholder="Farmer Name" className="w-full px-4 py-3.5 bg-stone-50 border border-stone-200 rounded-xl focus:ring-2 focus:ring-emerald-500 font-bold" />
              <div className="grid grid-cols-2 gap-4">
                <input type="number" required value={idInput} onChange={(e) => setIdInput(e.target.value)} placeholder="Unique ID" className="w-full px-4 py-3.5 bg-stone-50 border border-stone-200 rounded-xl font-bold" />
                <input type="password" required value={passwordInput} onChange={(e) => setPasswordInput(e.target.value)} placeholder="Password" className="w-full px-4 py-3.5 bg-stone-50 border border-stone-200 rounded-xl font-bold" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
                <select value={statusInput} onChange={(e) => setStatusInput(e.target.value as UserStatus)} className="w-full bg-stone-50 border border-stone-200 rounded-xl px-4 py-3 text-xs font-bold text-stone-600">
                    {STATUS_OPTIONS.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
                <select value={selectedCrop} onChange={(e) => setSelectedCrop(e.target.value as CropType)} className="w-full bg-stone-50 border border-stone-200 rounded-xl px-4 py-3 text-xs font-bold text-stone-600">
                    {ROOM_OPTIONS.map(r => <option key={r.id} value={r.id}>{r.label}</option>)}
                </select>
            </div>

            <button type="submit" disabled={loading} className="w-full bg-stone-900 text-white py-4 rounded-2xl font-black uppercase tracking-widest text-[10px] flex items-center justify-center gap-2">
              {loading ? <RefreshCcw className="w-4 h-4 animate-spin" /> : null}
              {loading ? "Connecting..." : "Enter Community"}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-0 sm:px-4 py-0 sm:py-8 h-[calc(100vh-64px)] sm:h-[750px]">
      <div className="flex h-full bg-white sm:rounded-[2.5rem] border border-stone-200 overflow-hidden shadow-2xl">
        
        {/* Sidebar */}
        <div className="hidden md:flex flex-col w-80 bg-stone-50/50 border-r border-stone-100">
          <div className="p-6 bg-white border-b border-stone-100">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-600 flex items-center justify-center text-white font-black overflow-hidden border-2 border-white">
                {user.avatar ? <img src={user.avatar} className="w-full h-full object-cover" /> : user.name[0]}
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-black text-stone-900 text-sm truncate">{user.name}</p>
                <p className="text-[9px] font-black text-stone-400 uppercase tracking-widest">SQL ID: #{user.idNumber}</p>
              </div>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-2">
            {ROOM_OPTIONS.map(room => (
              <button 
                key={room.id}
                onClick={() => setUser({...user, joinedCrop: room.id})}
                className={`w-full p-3 rounded-2xl transition-all flex items-center gap-3 ${user.joinedCrop === room.id ? 'bg-white border border-emerald-500 shadow-md' : 'hover:bg-stone-100 text-stone-500'}`}
              >
                <span className="text-lg">{room.icon}</span>
                <span className="font-black text-[11px] uppercase tracking-wider">{room.label}</span>
              </button>
            ))}
          </div>

          <div className="p-4 border-t border-stone-100">
            <button onClick={() => setUser(null)} className="w-full flex items-center justify-center gap-2 py-3 text-stone-400 font-bold text-xs uppercase tracking-widest hover:bg-red-50 rounded-xl transition-all">
              <LogOut className="w-4 h-4" /> Logout
            </button>
          </div>
        </div>

        {/* Chat Area */}
        <div className="flex-1 flex flex-col bg-[#fcfbf9] relative">
          <div className="bg-white/80 backdrop-blur-md p-4 border-b border-stone-100 flex justify-between items-center shadow-sm z-10">
            <div className="flex items-center gap-3">
              <div className="text-xl">{ROOM_OPTIONS.find(r => r.id === user.joinedCrop)?.icon}</div>
              <h2 className="font-black text-stone-900 capitalize text-sm">{user.joinedCrop} Global Community</h2>
            </div>
            <div className="relative">
              <button onClick={() => setShowMenu(!showMenu)} className="p-2 rounded-xl text-stone-400 hover:bg-stone-50">
                <MoreVertical className="w-5 h-5" />
              </button>
              {showMenu && (
                <div ref={menuRef} className="absolute right-0 mt-3 w-56 bg-white rounded-2xl shadow-2xl border border-stone-100 py-2 z-50">
                  <button onClick={clearCurrentChat} className="w-full text-left px-5 py-3 hover:bg-red-50 text-[10px] font-black uppercase tracking-widest text-red-600 flex items-center gap-3">
                    <Trash2 className="w-4 h-4" /> Clear My Feed
                  </button>
                </div>
              )}
            </div>
          </div>

          <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 sm:p-8 space-y-6">
            {messages.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-stone-300 text-center px-10">
                <Users className="w-12 h-12 mb-4 opacity-10" />
                <p className="text-[10px] font-black uppercase tracking-widest">No messages yet in this community hub.</p>
              </div>
            ) : (
              messages.map((m) => {
                const isMe = m.sender_name.includes(`#${user.idNumber}`) || m.sender_name === user.name;
                return (
                  <div key={m.id} className={`flex gap-3 ${isMe ? 'flex-row-reverse' : 'flex-row'} animate-in slide-in-from-bottom-2`}>
                    <div className="w-9 h-9 rounded-xl flex-shrink-0 bg-stone-200 overflow-hidden">
                      {m.sender_avatar ? <img src={m.sender_avatar} className="w-full h-full object-cover" /> : <div className="w-full h-full flex items-center justify-center text-xs font-black text-stone-400">{m.sender_name[0]}</div>}
                    </div>
                    <div className={`max-w-[85%] sm:max-w-[70%] px-4 py-3 rounded-2xl shadow-sm ${isMe ? 'bg-emerald-600 text-white rounded-tr-none' : 'bg-white text-stone-900 rounded-tl-none border border-stone-100'}`}>
                      {!isMe && <span className="text-[9px] font-black text-emerald-600 uppercase tracking-widest block mb-1">{m.sender_name}</span>}
                      {m.image && <img src={m.image} className="rounded-xl mb-3 max-h-64 object-contain w-full" />}
                      {m.text && <div className="text-sm font-medium">{m.text}</div>}
                    </div>
                  </div>
                );
              })
            )}
          </div>

          <div className="p-4 bg-white border-t border-stone-100">
            <div className="flex items-center gap-3">
              <button onClick={() => fileInputRef.current?.click()} className="text-stone-400 hover:text-stone-600"><Plus className="w-6 h-6" /></button>
              <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleFileChange} />
              <input type="text" value={inputText} onChange={(e) => setInputText(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && handleSend()} placeholder="Type a message..." className="flex-1 px-5 py-3.5 bg-stone-50 border border-stone-100 rounded-2xl focus:ring-2 focus:ring-emerald-500 text-sm font-bold" />
              <button onClick={handleSend} disabled={!inputText.trim() && !previewImage} className="p-4 rounded-2xl bg-emerald-600 text-white shadow-lg"><Send className="w-5 h-5" /></button>
            </div>
            {previewImage && (
              <div className="mt-4 relative inline-block">
                <img src={previewImage} className="w-20 h-20 object-cover rounded-xl border-2 border-emerald-500" />
                <button onClick={() => setPreviewImage(null)} className="absolute -top-2 -right-2 bg-stone-900 text-white p-1 rounded-full"><X className="w-3 h-3" /></button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
