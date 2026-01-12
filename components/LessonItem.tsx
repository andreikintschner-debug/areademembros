
import React from 'react';
import { Play, Clock, CheckCircle2, ChevronRight, ExternalLink } from 'lucide-react';
import { Lesson } from '../types';

interface LessonItemProps {
  lesson: Lesson;
  onWatch: () => void;
}

const LessonItem: React.FC<LessonItemProps> = ({ lesson, onWatch }) => {
  return (
    <div 
      onClick={onWatch}
      className="group bg-white/[0.02] hover:bg-white/[0.05] border border-white/5 rounded-3xl p-3 md:p-5 flex flex-col sm:flex-row sm:items-center space-y-4 sm:space-y-0 sm:space-x-6 cursor-pointer transition-all duration-300 active:scale-[0.99]"
    >
      {/* Thumbnail Container */}
      <div className="relative w-full sm:w-56 aspect-video rounded-2xl overflow-hidden shadow-2xl">
        <img 
          src={lesson.thumbnail} 
          alt={lesson.title} 
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700" 
          loading="lazy"
        />
        <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all flex items-center justify-center">
          <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center transform group-hover:scale-110 transition-all">
            <Play className="text-white ml-1" size={20} fill="white" />
          </div>
        </div>
        {lesson.status === 'completed' && (
          <div className="absolute top-3 left-3 bg-green-500 text-white p-1 rounded-full shadow-lg">
            <CheckCircle2 size={12} />
          </div>
        )}
      </div>

      {/* Content Info */}
      <div className="flex-1 space-y-2">
        <div className="flex items-center space-x-2">
           <span className="text-[#ff6b35] text-[10px] font-black tracking-widest uppercase opacity-60">Conteúdo Externo</span>
        </div>
        <h4 className="text-white font-montserrat font-bold text-lg md:text-xl leading-tight group-hover:text-[#ff6b35] transition-colors">
          {lesson.title}
        </h4>
        <div className="flex items-center space-x-4">
          <div className="flex items-center text-white/40 text-xs font-medium">
            <Clock size={14} className="mr-1.5" /> {lesson.duration}
          </div>
          <div className="h-1 w-1 bg-white/20 rounded-full"></div>
          <span className={`text-[10px] font-black tracking-widest uppercase ${
            lesson.status === 'in_progress' ? 'text-[#ffd700]' : 
            lesson.status === 'completed' ? 'text-green-500' : 'text-white/40'
          }`}>
            {lesson.status === 'in_progress' ? 'Continuar no YouTube' : 
             lesson.status === 'completed' ? 'Assistido' : 'Abrir no YouTube'}
          </span>
        </div>
      </div>

      {/* Desktop Action */}
      <div className="hidden sm:flex items-center justify-center pr-2">
        <div className="w-10 h-10 rounded-2xl border border-white/10 flex items-center justify-center text-white/20 group-hover:text-white group-hover:border-white/30 group-hover:bg-white/5 transition-all">
          <ExternalLink size={20} />
        </div>
      </div>

      {/* Mobile Action Button */}
      <button className="sm:hidden w-full py-4 bg-red-600 text-white font-black uppercase text-xs tracking-widest rounded-2xl shadow-xl shadow-red-900/20 active-scale flex items-center justify-center space-x-2">
        <Play size={14} fill="white" />
        <span>Abrir no YouTube</span>
      </button>
    </div>
  );
};

export default LessonItem;
