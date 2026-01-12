
import React from 'react';
import { Play, Star } from 'lucide-react';
import { Module } from '../types';

interface ModuleCardProps {
  module: Module;
  onClick: () => void;
}

const ModuleCard: React.FC<ModuleCardProps> = ({ module, onClick }) => {
  return (
    <div 
      onClick={onClick}
      className="
        snap-item flex-shrink-0 
        w-[80vw] sm:w-72 h-[420px] 
        glass-card rounded-[2.5rem] p-6 
        flex flex-col cursor-pointer transition-all duration-500 
        hover:scale-[1.02] hover:border-[#ff6b35]/40 
        hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)]
        group relative overflow-hidden
      "
    >
      {/* Background Accent Glow */}
      <div className="absolute -top-24 -right-24 w-48 h-48 bg-[#ff6b35]/10 blur-[80px] group-hover:bg-[#ff6b35]/20 transition-colors"></div>

      {/* Card Header */}
      <div className="flex justify-between items-start z-10">
        <div className="flex items-center space-x-2 bg-white/5 backdrop-blur-md px-3 py-1 rounded-full border border-white/10">
          <Star size={10} className="text-[#ffd700] fill-[#ffd700]" />
          <span className="text-[8px] font-black uppercase tracking-widest text-white/70">Premium Content</span>
        </div>
        <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-white/40 group-hover:text-[#ff6b35] group-hover:border-[#ff6b35]/40 transition-all">
          <Play size={12} fill="currentColor" />
        </div>
      </div>

      {/* Main Icon Area */}
      <div className="flex-1 flex items-center justify-center text-white group-hover:text-[#ff6b35] transition-all duration-500 transform group-hover:scale-110 drop-shadow-[0_0_20px_rgba(255,107,53,0.2)]">
        <div className="p-8 rounded-full bg-gradient-to-br from-white/5 to-transparent border border-white/5">
           {module.icon}
        </div>
      </div>

      {/* Content Info */}
      <div className="mt-4 z-10 space-y-4">
        <div className="space-y-1">
          <p className="text-[#ff6b35] text-[10px] font-black uppercase tracking-[0.2em] mb-1 opacity-70">Módulo</p>
          <h3 className="text-white text-lg font-montserrat font-extrabold uppercase leading-none tracking-tighter line-clamp-2 h-12">
            {module.title}
          </h3>
        </div>
        
        <div className="flex items-center justify-between pt-4 border-t border-white/5">
          <div className="flex flex-col">
            <span className="text-white/40 text-[9px] uppercase font-bold">Duração</span>
            <span className="text-white text-xs font-black">{module.lessonCount * 12}min total</span>
          </div>
          <div className="flex flex-col items-end">
            <span className="text-[#ffd700] text-[10px] font-black uppercase tracking-wider">
              {module.lessonCount} Aulas
            </span>
            <div className="h-1 w-12 bg-white/5 rounded-full mt-1 overflow-hidden">
               <div className="h-full bg-gradient-to-r from-[#ff6b35] to-[#ff003c] w-1/3"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ModuleCard;
