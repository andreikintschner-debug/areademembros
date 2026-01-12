import React, { useState, useRef, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import ModuleCard from './components/ModuleCard';
import LessonItem from './components/LessonItem';
import { AuthForms } from './components/AuthForms';
import { MODULES } from './constants';
import { Module, Lesson, ViewState, User, AuthView } from './types';
import { 
  ChevronLeft, 
  ChevronRight, 
  Home, 
  ChevronRight as ChevronRightIcon, 
  Menu,
  User as UserIcon,
  BookOpen,
  Trophy,
  Flame,
  ArrowLeft,
  Share2,
  Bookmark,
  LogOut,
  Settings,
  X,
  Lock,
  Loader2,
  FileText,
  Download,
  ExternalLink
} from 'lucide-react';

const App: React.FC = () => {
  // Estados de Autenticação
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [authView, setAuthView] = useState<AuthView>('login');
  
  // Estados de Navegação
  const [view, setView] = useState<ViewState>('dashboard');
  const [selectedModule, setSelectedModule] = useState<Module | null>(null);
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);
  const [isDark, setIsDark] = useState(true);
  const [loading, setLoading] = useState(true);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Verificar sessão salva
    const savedUser = localStorage.getItem('corpofit_user');
    if (savedUser) {
      setCurrentUser(JSON.parse(savedUser));
      setIsAuthenticated(true);
    }
    
    const timer = setTimeout(() => setLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  const handleLogin = (user: User) => {
    setCurrentUser(user);
    setIsAuthenticated(true);
    localStorage.setItem('corpofit_user', JSON.stringify(user));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setCurrentUser(null);
    localStorage.removeItem('corpofit_user');
    setShowLogoutModal(false);
    setView('dashboard');
  };

  const handleScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      const totalScroll = scrollWidth - clientWidth;
      const progress = totalScroll > 0 ? (scrollLeft / totalScroll) * 100 : 0;
      setScrollProgress(progress);
    }
  };

  const handleModuleClick = (module: Module) => {
    setSelectedModule(module);
    setView('module_detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleWatchLesson = (lesson: Lesson) => {
    if (lesson.videoUrl) {
      const videoId = lesson.videoUrl.split('/').pop()?.split('?')[0];
      const watchUrl = `https://www.youtube.com/watch?v=${videoId}`;
      window.open(watchUrl, '_blank');
    } else {
      setSelectedLesson(lesson);
      setView('lesson_player');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollAmount = clientWidth * 0.8;
      scrollRef.current.scrollTo({
        left: direction === 'left' ? scrollLeft - scrollAmount : scrollLeft + scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#050505] flex flex-col items-center justify-center p-6">
        <div className="relative w-24 h-24 mb-10">
          <div className="absolute inset-0 border-b-2 border-white/10 rounded-full"></div>
          <div className="absolute inset-0 border-b-2 border-[#ff6b35] rounded-full animate-spin"></div>
          <div className="absolute inset-4 bg-gradient-to-br from-[#ff6b35] to-[#ff003c] rounded-full blur-xl opacity-20 animate-pulse"></div>
        </div>
        <div className="text-center space-y-2">
          <h2 className="text-white font-montserrat font-black text-3xl tracking-tighter uppercase italic leading-none">
            PROTOCOLO<br/><span className="text-[#ff6b35]">CORPOFIT</span>
          </h2>
          <p className="text-white/30 text-[10px] font-black uppercase tracking-[0.5em]">Segurança & Performance</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <AuthForms view={authView} setView={setAuthView} onLogin={handleLogin} />;
  }

  return (
    <div className={`min-h-screen ${isDark ? 'text-white' : 'text-black'}`}>
      <Sidebar 
        currentView={view} 
        onNavigate={() => setView('dashboard')} 
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        user={currentUser}
        onOpenProfile={() => setView('profile')}
      />

      {/* Logout Modal */}
      {showLogoutModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/80 backdrop-blur-md animate-in fade-in duration-300">
          <div className="w-full max-sm glass-card rounded-[2.5rem] p-10 text-center space-y-6 animate-in zoom-in-95 duration-300">
             <div className="w-20 h-20 bg-red-500/10 rounded-full flex items-center justify-center text-red-500 mx-auto">
                <LogOut size={32} />
             </div>
             <div className="space-y-2">
                <h3 className="text-2xl font-montserrat font-black uppercase">Tem certeza?</h3>
                <p className="text-white/40 text-sm">Deseja realmente sair da sua conta e encerrar sua sessão atual?</p>
             </div>
             <div className="grid grid-cols-2 gap-4">
                <button onClick={() => setShowLogoutModal(false)} className="py-4 bg-white/5 hover:bg-white/10 text-white font-bold uppercase text-xs tracking-widest rounded-2xl transition-all">Cancelar</button>
                <button onClick={handleLogout} className="py-4 bg-red-500 text-white font-bold uppercase text-xs tracking-widest rounded-2xl shadow-lg shadow-red-900/20 active:scale-95 transition-all">Sair</button>
             </div>
          </div>
        </div>
      )}

      {/* Header Mobile */}
      <header className="lg:hidden fixed top-0 left-0 w-full h-[70px] bg-black/40 backdrop-blur-xl border-b border-white/5 flex items-center justify-between px-6 z-[50]">
        <button 
          onClick={() => setIsMenuOpen(true)}
          className="p-2 bg-white/5 rounded-2xl border border-white/10"
        >
          <Menu size={22} />
        </button>
        <div className="flex flex-col items-center">
          <span className="text-white font-montserrat font-black italic text-xs tracking-tight">CORPO<span className="text-[#ff6b35]">FIT</span></span>
        </div>
        <button onClick={() => setView('profile')} className="relative w-10 h-10 rounded-2xl bg-[#ffd700] flex items-center justify-center text-black shadow-lg">
          <UserIcon size={18} />
        </button>
      </header>

      <main className="lg:pl-72 pt-[70px] lg:pt-0 min-h-screen pb-20 lg:pb-0">
        {view === 'dashboard' ? (
          <div className="animate-in fade-in duration-1000">
            {/* Hero Section */}
            <section className="relative h-[250px] md:h-[400px] lg:h-[450px] overflow-hidden flex items-end justify-start px-6 md:px-12 pb-12">
              <div 
                className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-1000 scale-105" 
                style={{ backgroundImage: `url('https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop')` }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/60 to-transparent"></div>
              </div>
              
              <div className="relative z-10 max-w-4xl w-full">
                <div className="flex items-center space-x-3 mb-6">
                  <div className="px-4 py-1.5 glass-card rounded-full border border-white/10 flex items-center space-x-2">
                    <Flame size={14} className="text-[#ff6b35]" />
                    <span className="text-[10px] font-black uppercase tracking-widest text-white/80">Plano Ativo</span>
                  </div>
                </div>

                <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-montserrat font-black italic text-white leading-none tracking-tighter uppercase mb-4">
                  TRANSFORME SEU<br/><span className="text-[#ff6b35] text-glow">CORPO</span>
                </h1>
                <p className="text-white/50 text-xs md:text-sm lg:text-base font-medium max-w-lg mb-8 leading-relaxed">
                  Bem-vindo, {currentUser?.name.split(' ')[0]}. Sua jornada de transformação continua agora.
                </p>
              </div>
            </section>

            {/* Modules */}
            <section className="px-6 md:px-12 py-12">
              <div className="flex items-center justify-between mb-8 sm:mb-12">
                <h2 className="text-2xl sm:text-3xl lg:text-5xl font-montserrat font-black uppercase tracking-tighter">Sua Jornada</h2>
                <div className="flex space-x-2 md:space-x-4">
                  <button onClick={() => scroll('left')} className="w-10 h-10 sm:w-14 sm:h-14 rounded-2xl sm:rounded-3xl glass-card flex items-center justify-center hover:bg-[#ff6b35] group transition-all active:scale-90">
                    <ChevronLeft size={20} className="sm:size-24 group-hover:text-white" />
                  </button>
                  <button onClick={() => scroll('right')} className="w-10 h-10 sm:w-14 sm:h-14 rounded-2xl sm:rounded-3xl glass-card flex items-center justify-center hover:bg-[#ff6b35] group transition-all active:scale-90">
                    <ChevronRight size={20} className="sm:size-24 group-hover:text-white" />
                  </button>
                </div>
              </div>

              <div 
                ref={scrollRef}
                onScroll={handleScroll}
                className="flex overflow-x-auto space-x-6 md:space-x-8 hide-scrollbar py-6 snap-x snap-mandatory"
              >
                {MODULES.map(module => (
                  <div key={module.id} className="snap-center sm:snap-start">
                    <ModuleCard 
                      module={module} 
                      onClick={() => handleModuleClick(module)} 
                    />
                  </div>
                ))}
              </div>
            </section>
          </div>
        ) : view === 'profile' ? (
          <div className="p-6 md:p-12 animate-in fade-in slide-in-from-bottom duration-700 max-w-4xl mx-auto space-y-12">
             <div className="space-y-4">
                <button onClick={() => setView('dashboard')} className="flex items-center space-x-2 text-white/40 hover:text-white transition-all group active-scale mb-4">
                  <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
                  <span className="font-bold uppercase tracking-widest text-xs">Voltar</span>
                </button>
                <h1 className="text-4xl md:text-6xl font-montserrat font-black uppercase tracking-tighter">Seu Perfil</h1>
             </div>

             <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
                <div className="md:col-span-4 space-y-6">
                   <div className="glass-card rounded-[3rem] p-8 text-center space-y-6 relative overflow-hidden group">
                      <div className="absolute inset-0 bg-gradient-to-b from-[#ff6b35]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                      <div className="relative inline-block">
                         <div className="w-32 h-32 rounded-full bg-[#ffd700] mx-auto flex items-center justify-center text-black text-5xl font-black shadow-2xl">
                           {currentUser?.name[0]}
                         </div>
                         <button className="absolute bottom-0 right-0 w-10 h-10 bg-[#ff6b35] rounded-full border-4 border-[#111111] flex items-center justify-center text-white shadow-lg">
                           <Settings size={18} />
                         </button>
                      </div>
                      <div className="space-y-1">
                         <h3 className="text-xl font-bold">{currentUser?.name}</h3>
                         <p className="text-white/40 text-xs uppercase tracking-widest">{currentUser?.email}</p>
                      </div>
                      <div className="pt-6 border-t border-white/5 grid grid-cols-2 gap-4">
                         <div className="text-center">
                            <span className="block text-xl font-black text-[#ff6b35]">14</span>
                            <span className="text-[10px] uppercase font-bold text-white/20">Aulas</span>
                         </div>
                         <div className="text-center">
                            <span className="block text-xl font-black text-[#ffd700]">3</span>
                            <span className="text-[10px] uppercase font-bold text-white/20">Badges</span>
                         </div>
                      </div>
                   </div>
                   
                   <button onClick={() => setShowLogoutModal(true)} className="w-full py-5 bg-red-500/10 hover:bg-red-500 text-red-500 hover:text-white font-montserrat font-black uppercase text-xs tracking-widest rounded-2xl transition-all flex items-center justify-center space-x-2">
                      <LogOut size={18} />
                      <span>Sair da Conta</span>
                   </button>
                </div>

                <div className="md:col-span-8 space-y-8">
                   <div className="glass-card rounded-[2.5rem] p-10 space-y-8">
                      <h3 className="text-xl font-montserrat font-black uppercase tracking-widest flex items-center space-x-4">
                         <span className="w-8 h-[1px] bg-[#ff6b35]"></span>
                         <span>Configurações</span>
                      </h3>
                      <div className="space-y-6">
                         <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            <div className="space-y-2">
                               <label className="text-[10px] uppercase font-black tracking-widest text-white/20 ml-2">Nome de Exibição</label>
                               <input type="text" defaultValue={currentUser?.name} className="w-full bg-white/5 border border-white/5 rounded-2xl px-6 py-4 text-sm focus:outline-none focus:border-[#ff6b35]/50 transition-all" />
                            </div>
                            <div className="space-y-2">
                               <label className="text-[10px] uppercase font-black tracking-widest text-white/20 ml-2">Email</label>
                               <input type="email" readOnly value={currentUser?.email} className="w-full bg-white/5 border border-white/5 rounded-2xl px-6 py-4 text-sm opacity-50 cursor-not-allowed" />
                            </div>
                         </div>
                         <div className="pt-6">
                            <button className="px-10 py-4 bg-[#ff6b35] text-white font-black uppercase text-xs tracking-widest rounded-2xl hover:bg-[#ff8c61] active:scale-95 transition-all">Salvar Alterações</button>
                         </div>
                      </div>
                   </div>

                   <div className="glass-card rounded-[2.5rem] p-10 space-y-6">
                      <h3 className="text-xl font-montserrat font-black uppercase tracking-widest">Segurança</h3>
                      <button className="flex items-center space-x-4 text-white/40 hover:text-[#ff6b35] transition-all group">
                         <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center group-hover:bg-[#ff6b35]/10 group-hover:text-[#ff6b35]">
                            <Lock size={20} />
                         </div>
                         <div className="text-left">
                            <span className="block font-bold text-sm text-white">Alterar Senha</span>
                            <span className="text-xs uppercase tracking-widest opacity-40">Recomendado a cada 3 meses</span>
                         </div>
                      </button>
                   </div>
                </div>
             </div>
          </div>
        ) : view === 'module_detail' ? (
          <div className="p-6 md:p-12 animate-in slide-in-from-right duration-700 max-w-6xl mx-auto">
            <nav className="flex items-center space-x-3 text-white/40 text-[10px] md:text-xs mb-12 font-black tracking-widest uppercase overflow-x-auto whitespace-nowrap hide-scrollbar">
              <button onClick={() => setView('dashboard')} className="hover:text-white transition-colors flex items-center">
                <Home size={14} className="mr-2" /> Home
              </button>
              <ChevronRightIcon size={12} className="opacity-20" />
              <span className="text-white/20">Programas</span>
              <ChevronRightIcon size={12} className="opacity-20" />
              <span className="text-[#ff6b35]">{selectedModule?.title}</span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
               <div className="lg:col-span-8 space-y-12">
                  <div className="space-y-4">
                     <div className="flex items-center space-x-3">
                        <span className="text-[#ffd700] text-[10px] font-black uppercase tracking-[0.4em]">Série Técnica</span>
                     </div>
                     <h2 className="text-4xl md:text-6xl lg:text-7xl font-montserrat font-black uppercase leading-[0.9] tracking-tighter">
                        {selectedModule?.title}
                     </h2>

                     {/* Botões de Ação para Mobile */}
                     <div className="lg:hidden space-y-4 mt-6">
                        {selectedModule?.pdfUrl && (
                           <a 
                             href={selectedModule.pdfUrl} 
                             target="_blank" 
                             rel="noopener noreferrer"
                             className="w-full py-4 bg-white/5 border border-white/10 text-white font-black uppercase text-[10px] tracking-widest rounded-2xl flex items-center justify-center space-x-3"
                           >
                             <FileText size={16} className="text-[#ff6b35]" />
                             <span>Baixar Material em PDF</span>
                           </a>
                        )}
                        {selectedModule?.externalLinkUrl && (
                           <a 
                             href={selectedModule.externalLinkUrl} 
                             target="_blank" 
                             rel="noopener noreferrer"
                             className="w-full py-4 bg-white/5 border border-white/10 text-white font-black uppercase text-[10px] tracking-widest rounded-2xl flex items-center justify-center space-x-3"
                           >
                             <ExternalLink size={16} className="text-[#ffd700]" />
                             <span>{selectedModule.externalLinkLabel || "Acessar Link Externo"}</span>
                           </a>
                        )}
                     </div>
                  </div>

                  {/* Descrição do Módulo */}
                  {selectedModule?.description && (
                    <div className="glass-card rounded-3xl p-6 md:p-8 border-l-4 border-l-[#ff6b35] animate-in fade-in slide-in-from-left duration-700">
                      <p className="text-white/80 text-sm md:text-base leading-relaxed whitespace-pre-wrap font-medium">
                        {selectedModule.description}
                      </p>
                    </div>
                  )}

                  <div className="space-y-4">
                    {selectedModule?.lessons.map((lesson, idx) => (
                      <div key={lesson.id} className="animate-in fade-in slide-in-from-bottom duration-700" style={{ animationDelay: `${idx * 80}ms` }}>
                        <LessonItem 
                          lesson={lesson} 
                          onWatch={() => handleWatchLesson(lesson)} 
                        />
                      </div>
                    ))}
                  </div>
               </div>

               <div className="hidden lg:block lg:col-span-4 space-y-8">
                  <div className="glass-card rounded-[2.5rem] p-8 sticky top-12 space-y-8">
                     <div className="space-y-2">
                        <h4 className="text-white font-montserrat font-black uppercase text-xl">Seu Progresso</h4>
                        <p className="text-white/40 text-xs font-medium">
                          {selectedModule?.lessonCount === 0 
                            ? "Módulo de material exclusivo para download." 
                            : `Você concluiu 4 de ${selectedModule?.lessonCount} aulas deste módulo.`}
                        </p>
                     </div>
                     <div className="relative h-2 w-full bg-white/5 rounded-full overflow-hidden">
                        <div className="absolute top-0 left-0 h-full bg-gradient-to-r from-[#ff6b35] to-[#ff003c] w-[40%]"></div>
                     </div>
                     
                     <div className="space-y-4 pt-4 border-t border-white/5">
                        {selectedModule?.pdfUrl && (
                          <a 
                            href={selectedModule.pdfUrl} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="w-full py-5 bg-white/5 border border-white/10 hover:bg-white/10 text-white font-montserrat font-black uppercase text-xs tracking-[0.2em] rounded-2xl flex items-center justify-center space-x-3 transition-all active-scale"
                          >
                            <FileText size={18} className="text-[#ff6b35]" />
                            <span>Baixar Guia PDF</span>
                          </a>
                        )}

                        {selectedModule?.externalLinkUrl && (
                          <a 
                            href={selectedModule.externalLinkUrl} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="w-full py-5 bg-white/5 border border-white/10 hover:bg-white/10 text-white font-montserrat font-black uppercase text-xs tracking-[0.2em] rounded-2xl flex items-center justify-center space-x-3 transition-all active-scale"
                          >
                            <ExternalLink size={18} className="text-[#ffd700]" />
                            <span>{selectedModule.externalLinkLabel || "Link Externo"}</span>
                          </a>
                        )}

                        <button className="w-full py-5 bg-[#ffd700] text-black font-montserrat font-black uppercase text-xs tracking-[0.2em] rounded-2xl shadow-2xl active-scale">
                           {selectedModule?.lessonCount === 0 ? "Acessar Conteúdo" : "Continuar Programa"}
                        </button>
                     </div>
                  </div>
               </div>
            </div>
          </div>
        ) : (
          <div className="p-6 md:p-12">
             <button onClick={() => setView('module_detail')} className="flex items-center space-x-2 text-white/40 hover:text-white transition-all mb-8">
                <ArrowLeft size={20} />
                <span className="font-bold uppercase text-xs">Voltar</span>
             </button>
             <div className="aspect-video w-full bg-black rounded-3xl overflow-hidden shadow-2xl">
                {selectedLesson?.videoUrl ? (
                   <iframe className="w-full h-full" src={selectedLesson.videoUrl} title={selectedLesson.title} frameBorder="0" allowFullScreen></iframe>
                ) : (
                   <div className="w-full h-full flex flex-col items-center justify-center space-y-4">
                      <Loader2 className="animate-spin text-[#ff6b35]" size={48} />
                      <p className="text-white/40 font-bold uppercase tracking-widest text-xs">Aguardando sinal...</p>
                   </div>
                )}
             </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default App;