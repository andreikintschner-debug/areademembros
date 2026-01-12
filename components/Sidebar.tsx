import React from 'react';
import { Home, BookOpen, X, User } from 'lucide-react';
import { User as UserType } from '../types';

interface SidebarProps {
  currentView: string;
  onNavigate: (view: 'dashboard') => void;
  isOpen: boolean;
  onClose: () => void;
  user: UserType | null;
  onOpenProfile: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, onNavigate, isOpen, onClose, user, onOpenProfile }) => {
  return (
    <>
      {isOpen && <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-[60] lg:hidden" onClick={onClose} />}

      <aside className={`fixed left-0 top-0 h-full flex flex-col z-[70] bg-[#111111] lg:bg-[#0d0d0d] border-r border-white/[0.03] w-[280px] lg:w-72 transform ${isOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 transition-all duration-500 shadow-[20px_0_50px_rgba(0,0,0,0.5)]`}>
        
        <button onClick={onClose} className="lg:hidden absolute top-6 right-6 w-10 h-10 flex items-center justify-center text-white/40 bg-white/5 rounded-2xl"><X size={20} /></button>

        <div onClick={() => { onOpenProfile(); onClose(); }} className="p-8 pt-10 flex flex-row items-center space-x-4 cursor-pointer group">
          <div className="relative">
            <div className="w-14 h-14 rounded-full bg-[#ffd700] flex items-center justify-center text-black font-montserrat font-black text-2xl shadow-lg group-hover:scale-110 transition-transform">
              {user?.name[0]}
            </div>
            <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 bg-green-500 border-2 border-[#111111] rounded-full"></div>
          </div>
          <div className="overflow-hidden">
            <h3 className="text-white font-montserrat font-bold text-base tracking-tight truncate group-hover:text-[#ff6b35] transition-colors">{user?.name}</h3>
            <p className="text-white/30 text-[10px] font-medium truncate uppercase tracking-widest mt-0.5">Membro Premium</p>
          </div>
        </div>

        <nav className="flex-1 mt-4 px-4 space-y-2">
          <button onClick={() => { onNavigate('dashboard'); onClose(); }} className={`w-full flex items-center space-x-4 px-5 py-4 rounded-2xl transition-all duration-300 ${currentView === 'dashboard' ? 'bg-[#ffd700] text-black shadow-lg' : 'text-white/40 hover:text-white hover:bg-white/[0.03]'}`}>
            <Home size={22} />
            <span className="font-bold text-[14px]">Dashboard</span>
          </button>
          <button onClick={() => { onOpenProfile(); onClose(); }} className={`w-full flex items-center space-x-4 px-5 py-4 rounded-2xl transition-all duration-300 ${currentView === 'profile' ? 'bg-white/5 text-white' : 'text-white/40 hover:text-white hover:bg-white/[0.03]'}`}>
            <User size={22} />
            <span className="font-bold text-[14px]">Meu Perfil</span>
          </button>
          <button className="w-full flex items-center space-x-4 px-5 py-4 rounded-2xl text-white/40 hover:bg-white/[0.03] transition-all"><BookOpen size={22} /><span className="font-bold text-[14px]">Meus Cursos</span></button>
        </nav>

        <div className="p-8 border-t border-white/[0.02] flex flex-col items-center">
          <p className="text-white/10 text-[9px] font-black uppercase tracking-widest">Protocolo CorpoFit v1.0</p>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;